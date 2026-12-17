"use client";

import { MessageCircleQuestionIcon, RotateCcwIcon, ScrollTextIcon } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { PublishReadingContext } from "@/components/chart/readings-context";
import { Badge } from "@/components/ui/badge";
import { DrumLoader } from "@/components/ornaments/drum-watermark";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInterpretation } from "@/hooks/use-interpretation";
import { paragraphEvidence } from "@/lib/interpret/evidence";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { MAX_QUESTION_LENGTH, TOPIC_IDS, TOPIC_LABEL, type SectionId } from "@/lib/interpret/types";

export const SOURCE_NOTE = {
  ai: "Luận giải do AI viết dựa trên dữ kiện lá số, đã qua kiểm tra tự động.",
  cache: "Luận giải do AI viết dựa trên dữ kiện lá số, đã qua kiểm tra tự động.",
  fallback: "Tóm lược từ tri thức có sẵn, chưa có luận giải AI cho phần này.",
} as const;

/** Một section luận giải AI (SPEC §3.4, §3.5): stream theo đoạn, mỗi đoạn kèm chip căn cứ. */
export function InterpretationBlock({
  input,
  section,
  question,
  startLabel,
  autoStart,
  onSelectPalace,
}: {
  input: string;
  section: SectionId;
  question?: string;
  startLabel?: string;
  autoStart?: boolean;
  onSelectPalace?: (palace: string) => void;
}) {
  const { state, start } = useInterpretation(input, section, question);

  useEffect(() => {
    if (autoStart) void start();
  }, [autoStart, start]);

  // Phần đã xong được đưa vào bản in / PDF
  const publish = useContext(PublishReadingContext);
  useEffect(() => {
    if (state.status === "done") publish({ section, question, state });
  }, [publish, section, question, state]);

  if (state.status === "idle") {
    return startLabel ? (
      <Button variant="outline" className="w-full" onClick={start}>
        <ScrollTextIcon />
        {startLabel}
      </Button>
    ) : null;
  }

  return (
    <div className="space-y-4" aria-live="polite" aria-busy={state.status === "loading" || state.status === "validating"}>
      {state.status === "validating" && <p className="text-ui text-ink-soft italic">Đang kiểm tra lại…</p>}
      {state.paragraphs.map((p, i) => (
        <div key={i} className="space-y-2">
          {p.heading && <h4 className="font-serif font-semibold">{p.heading}</h4>}
          <p className="font-reading text-body">{p.text}</p>
          <div className="flex flex-wrap gap-1.5">
            {paragraphEvidence(p.claims).map((e) =>
              e.palace && onSelectPalace ? (
                <button key={e.id} type="button" onClick={() => onSelectPalace(e.palace!)} title="Xem cung này trên lá số">
                  <Badge variant="outline" className="cursor-pointer hover:border-gilt">
                    {e.label}
                  </Badge>
                </button>
              ) : (
                <Badge key={e.id} variant="outline">
                  {e.label}
                </Badge>
              )
            )}
          </div>
        </div>
      ))}
      {(state.status === "loading" || state.status === "validating") && (
        <div className="space-y-2">
          {state.status === "loading" && !state.paragraphs.length && <DrumLoader label="Đang luận giải…" />}
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      )}
      {state.status === "done" && state.verseEntries.length > 0 && (
        <div className="space-y-4 border-t border-wood pt-4">
          <h4 className="font-serif font-semibold">Cổ thư luận</h4>
          {state.verseEntries.map((c) => (
            <figure key={c.id} className="space-y-2">
              <blockquote className="border-l-2 border-gilt pl-4 font-serif italic whitespace-pre-line">{c.text}</blockquote>
              <figcaption className="pl-4 text-caption text-ink-soft">— {c.source}</figcaption>
              <p className="font-reading text-body">{c.explanation}</p>
            </figure>
          ))}
        </div>
      )}
      {state.status === "done" && (
        <div className="space-y-1 border-t border-wood pt-3">
          {state.summary && <p className="font-medium">{state.summary}</p>}
          {state.source && <p className="text-caption text-ink-soft italic">{SOURCE_NOTE[state.source]}</p>}
          <p className="text-caption text-ink-soft italic">Các lời khuyên chỉ là gợi ý tham khảo theo xu hướng lá số, không thay thế ý kiến chuyên môn.</p>
        </div>
      )}
      {state.status === "error" && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-ui text-destructive">{state.error}</p>
          <Button variant="outline" size="sm" onClick={start}>
            <RotateCcwIcon />
            Thử lại
          </Button>
        </div>
      )}
    </div>
  );
}

type TabDef =
  | { id: string; label: string; kind: "section"; section: SectionId; autoStart: boolean; startLabel?: string }
  | { id: string; label: string; kind: "topics" }
  | { id: string; label: string; kind: "ask" };

/** Chia luận giải thành các tab (mỗi tab một chủ đề), chỉ gọi AI cho tab được mở; tab đã mở giữ nguyên nội dung. */
export function ChartInterpretation({
  input,
  viewYear,
  onSelectPalace,
}: {
  input: string;
  viewYear: number;
  onSelectPalace: (palace: string) => void;
}) {
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState("overview");
  const [visited, setVisited] = useState<Set<string>>(() => new Set(["overview"]));
  const [topic, setTopic] = useState<(typeof TOPIC_IDS)[number]>(TOPIC_IDS[0]);
  const [draft, setDraft] = useState("");
  const [question, setQuestion] = useState<string | null>(null);

  const tabs: TabDef[] = [
    { id: "overview", label: "Tổng quan", kind: "section", section: "overview", autoStart: true },
    { id: "current_decade", label: "Đại hạn", kind: "section", section: "current_decade", autoStart: true },
    { id: "yearly", label: `Năm ${viewYear}`, kind: "section", section: "yearly", autoStart: true },
    // Lưu nguyệt gọi theo yêu cầu (SPEC §7.3): mỗi phần một lần gọi AI
    { id: "monthly", label: "Từng tháng", kind: "section", section: "monthly", autoStart: false, startLabel: "Luận từng tháng trong năm" },
    { id: "topics", label: "Chuyên đề", kind: "topics" },
    { id: "ask", label: "Hỏi thêm", kind: "ask" },
  ];

  const select = (id: string) => {
    setActive(id);
    setVisited((v) => (v.has(id) ? v : new Set(v).add(id)));
  };

  return (
    <section aria-label="Luận giải" className="space-y-5 rounded-[var(--radius)] border border-wood bg-card p-5 md:p-8">
      <h2 className="font-serif text-h2 font-bold">Luận giải</h2>
      {!started ? (
        <Button className="w-full sm:w-auto" onClick={() => setStarted(true)}>
          <ScrollTextIcon />
          Luận giải tổng quan
        </Button>
      ) : (
        <Tabs value={active} onValueChange={select} className="gap-5">
          <div className="-mx-5 overflow-x-auto px-5 md:-mx-8 md:px-8">
            <TabsList variant="line" className="h-auto w-max min-w-full justify-start gap-1 border-b border-wood pb-0">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="h-auto flex-none px-3 py-2 font-serif text-base data-active:text-cinnabar-text group-data-[variant=line]/tabs-list:data-active:after:bg-cinnabar after:-bottom-px"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {tabs.map((t) => (
            <TabsContent key={t.id} value={t.id} forceMount className="space-y-4 text-base data-[state=inactive]:hidden">
              {visited.has(t.id) && t.kind === "section" && (
                <InterpretationBlock
                  input={input}
                  section={t.section}
                  autoStart={t.autoStart}
                  startLabel={t.startLabel}
                  onSelectPalace={onSelectPalace}
                />
              )}
              {visited.has(t.id) && t.kind === "topics" && (
                <>
                  <div role="group" aria-label="Chọn chuyên đề" className="flex flex-wrap gap-2">
                    {TOPIC_IDS.map((id) => (
                      <Button key={id} type="button" size="sm" variant={topic === id ? "default" : "outline"} aria-pressed={topic === id} onClick={() => setTopic(id)}>
                        {TOPIC_LABEL[id]}
                      </Button>
                    ))}
                  </div>
                  {TOPIC_IDS.map((id) => (
                    <div key={id} hidden={topic !== id}>
                      <InterpretationBlock
                        input={input}
                        section={`topic.${id}`}
                        startLabel={`Luận chuyên đề ${TOPIC_LABEL[id].toLowerCase()}`}
                        onSelectPalace={onSelectPalace}
                      />
                    </div>
                  ))}
                </>
              )}
              {visited.has(t.id) && t.kind === "ask" && (
                // Hỏi thêm một câu về lá số (section "ask"): mỗi câu hỏi một lần gọi AI, cache theo câu hỏi
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const q = draft.replace(/\s+/g, " ").trim();
                    if (q) setQuestion(q);
                  }}
                >
                  <Textarea
                    value={draft}
                    maxLength={MAX_QUESTION_LENGTH}
                    rows={2}
                    placeholder="Ví dụ: Năm nay có nên đổi việc? Chuyện tình cảm sắp tới ra sao?"
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <Button type="submit" variant="outline" className="w-full sm:w-auto" disabled={!draft.trim()}>
                    <MessageCircleQuestionIcon />
                    Hỏi
                  </Button>
                  {question && (
                    <div className="space-y-3 pt-2">
                      <p className="font-medium">Câu hỏi: {question}</p>
                      <InterpretationBlock key={question} input={input} section="ask" question={question} autoStart onSelectPalace={onSelectPalace} />
                    </div>
                  )}
                </form>
              )}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </section>
  );
}
