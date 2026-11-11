"use client";

import { RotateCcwIcon, SparklesIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { DrumLoader } from "@/components/ornaments/drum-watermark";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInterpretation } from "@/hooks/use-interpretation";
import { paragraphEvidence } from "@/lib/interpret/evidence";
import { Textarea } from "@/components/ui/textarea";
import { MAX_QUESTION_LENGTH, TOPIC_IDS, TOPIC_LABEL, type SectionId } from "@/lib/interpret/types";

const SOURCE_NOTE = {
  ai: "Luận giải do AI viết dựa trên dữ kiện lá số, đã qua kiểm tra tự động.",
  cache: "Luận giải do AI viết dựa trên dữ kiện lá số, đã qua kiểm tra tự động.",
  fallback: "Tóm lược từ tri thức có sẵn, chưa có luận giải AI cho phần này.",
} as const;

/** Một section luận giải AI (SPEC §3.4, §3.5): stream theo đoạn, mỗi đoạn kèm chip căn cứ. */
export function InterpretationBlock({
  input,
  section,
  cauHoi,
  startLabel,
  autoStart,
  onSelectPalace,
}: {
  input: string;
  section: SectionId;
  cauHoi?: string;
  startLabel?: string;
  autoStart?: boolean;
  onSelectPalace?: (palace: string) => void;
}) {
  const { state, start } = useInterpretation(input, section, cauHoi);

  useEffect(() => {
    if (autoStart) void start();
  }, [autoStart, start]);

  if (state.status === "idle") {
    return startLabel ? (
      <Button variant="outline" className="w-full" onClick={start}>
        <SparklesIcon />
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
      {state.status === "done" && state.coThu.length > 0 && (
        <div className="space-y-4 border-t border-wood pt-4">
          <h4 className="font-serif font-semibold">Cổ thư luận</h4>
          {state.coThu.map((c) => (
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

/** Nút "Luận giải tổng quan" → các section AI của cả lá số (SPEC §2, §7.3). */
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
  const [draft, setDraft] = useState("");
  const [question, setQuestion] = useState<string | null>(null);
  const sections: { id: SectionId; title: string }[] = [
    { id: "tong_quan", title: "Tổng quan" },
    { id: "dai_han_hien_tai", title: "Đại hạn hiện tại" },
    { id: "luu_nien", title: `Năm ${viewYear}` },
  ];

  return (
    <section aria-label="Luận giải" className="space-y-6 rounded-[var(--radius)] border border-wood bg-card p-5 md:p-8">
      <h2 className="font-serif text-h2 font-bold">Luận giải</h2>
      {!started ? (
        <Button className="w-full sm:w-auto" onClick={() => setStarted(true)}>
          <SparklesIcon />
          Luận giải tổng quan
        </Button>
      ) : (
        <>
          {sections.map((s) => (
            <div key={s.id} className="space-y-3 border-t border-wood pt-5 first:border-t-0 first:pt-0">
              <h3 className="font-serif text-lg font-semibold">{s.title}</h3>
              <InterpretationBlock input={input} section={s.id} autoStart onSelectPalace={onSelectPalace} />
            </div>
          ))}
          {/* Lưu nguyệt và chuyên đề xuyên cung (SPEC §7.3): gọi theo yêu cầu, mỗi phần một lần gọi AI */}
          <div className="space-y-3 border-t border-wood pt-5">
            <h3 className="font-serif text-lg font-semibold">12 tháng âm lịch năm {viewYear}</h3>
            <InterpretationBlock input={input} section="luu_nguyet" startLabel="Luận từng tháng trong năm" onSelectPalace={onSelectPalace} />
          </div>
          {TOPIC_IDS.map((t) => (
            <div key={t} className="space-y-3 border-t border-wood pt-5">
              <h3 className="font-serif text-lg font-semibold">{TOPIC_LABEL[t]}</h3>
              <InterpretationBlock
                input={input}
                section={`chu_de.${t}`}
                startLabel={`Luận chuyên đề ${TOPIC_LABEL[t].toLowerCase()}`}
                onSelectPalace={onSelectPalace}
              />
            </div>
          ))}
          {/* Hỏi thêm một câu về lá số (section "hoi"): mỗi câu hỏi một lần gọi AI, cache theo câu hỏi */}
          <form
            className="space-y-3 border-t border-wood pt-5"
            onSubmit={(e) => {
              e.preventDefault();
              const q = draft.replace(/\s+/g, " ").trim();
              if (q) setQuestion(q);
            }}
          >
            <h3 className="font-serif text-lg font-semibold">Hỏi thêm về lá số</h3>
            <Textarea
              value={draft}
              maxLength={MAX_QUESTION_LENGTH}
              rows={2}
              placeholder="Ví dụ: Năm nay có nên đổi việc? Chuyện tình cảm sắp tới ra sao?"
              onChange={(e) => setDraft(e.target.value)}
            />
            <Button type="submit" variant="outline" className="w-full sm:w-auto" disabled={!draft.trim()}>
              <SparklesIcon />
              Hỏi
            </Button>
            {question && (
              <div className="space-y-3 pt-2">
                <p className="font-medium">Câu hỏi: {question}</p>
                <InterpretationBlock key={question} input={input} section="hoi" cauHoi={question} autoStart onSelectPalace={onSelectPalace} />
              </div>
            )}
          </form>
        </>
      )}
    </section>
  );
}
