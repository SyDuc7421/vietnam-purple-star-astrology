"use client";

import { MessageCircleQuestionIcon, RotateCcwIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { InterpretationBlock } from "@/components/chart/interpretation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { InterpretState } from "@/hooks/use-interpretation";
import { chatHistory, FOLLOW_UPS, STARTERS, type Turn } from "@/lib/interpret/chat";
import { MAX_QUESTION_LENGTH } from "@/lib/interpret/types";

/** Hỏi đáp nối tiếp về lá số (section "ask"): mỗi câu hỏi một lần gọi AI, kèm vài lượt trước để hiểu câu hỏi tiếp. */
export function AskChat({ input, onSelectPalace }: { input: string; onSelectPalace: (palace: string) => void }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");

  const last = turns.at(-1);
  // Chờ lượt trước xong mới hỏi tiếp: lượt sau cần câu trả lời trước làm ngữ cảnh
  const busy = Boolean(last && !last.result);

  const ask = (raw: string) => {
    const question = raw.replace(/\s+/g, " ").trim().slice(0, MAX_QUESTION_LENGTH);
    if (!question || busy) return;
    setTurns((t) => [...t, { id: t.length, question, history: chatHistory(t), result: null }]);
    setDraft("");
  };

  const finish = useCallback(
    (id: number, state: InterpretState) =>
      setTurns((t) => (t[id]?.result ? t : t.map((turn) => (turn.id === id ? { ...turn, result: state } : turn)))),
    [],
  );

  const suggestions = !last ? STARTERS : last.result?.status === "done" ? FOLLOW_UPS : [];

  return (
    <div className="space-y-5">
      {turns.map((turn) => (
        <div key={turn.id} className="space-y-3 border-b border-wood pb-5 last:border-b-0 last:pb-0">
          <p className="font-medium">
            <MessageCircleQuestionIcon className="mr-1.5 inline size-4 align-[-2px] text-cinnabar-text" aria-hidden />
            {turn.question}
          </p>
          <InterpretationBlock
            input={input}
            section="ask"
            question={turn.question}
            history={turn.history}
            autoStart
            onSelectPalace={onSelectPalace}
            onDone={(state) => finish(turn.id, state)}
          />
        </div>
      ))}

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        {suggestions.length > 0 && (
          <div role="group" aria-label="Câu hỏi gợi ý" className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <Button key={s} type="button" size="sm" variant="outline" className="h-auto py-1.5 text-left whitespace-normal" onClick={() => ask(s)}>
                {s}
              </Button>
            ))}
          </div>
        )}
        <Textarea
          value={draft}
          maxLength={MAX_QUESTION_LENGTH}
          rows={2}
          aria-label={last ? "Hỏi tiếp" : "Câu hỏi về lá số"}
          placeholder={last ? "Hỏi tiếp, ví dụ: Vậy nên chuẩn bị gì?" : "Ví dụ: Năm nay có nên đổi việc? Chuyện tình cảm sắp tới ra sao?"}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            // Enter gửi, Shift+Enter xuống dòng
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              ask(draft);
            }
          }}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="outline" className="w-full sm:w-auto" disabled={!draft.trim() || busy}>
            <MessageCircleQuestionIcon />
            {last ? "Hỏi tiếp" : "Hỏi"}
          </Button>
          {turns.length > 0 && !busy && (
            <Button type="button" variant="ghost" className="w-full sm:w-auto" onClick={() => setTurns([])}>
              <RotateCcwIcon />
              Hỏi chuyện khác
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
