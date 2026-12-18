"use client";

import { useCallback, useRef, useState } from "react";
import type { ChatTurn, VerseEntry, InterpretEvent, OutputSource, Paragraph, SectionId } from "@/lib/interpret/types";

export type InterpretState = {
  status: "idle" | "loading" | "validating" | "done" | "error";
  paragraphs: Paragraph[];
  summary: string | null;
  verseEntries: VerseEntry[];
  source: OutputSource | null;
  error: string | null;
};

const IDLE: InterpretState = { status: "idle", paragraphs: [], summary: null, verseEntries: [], source: null, error: null };

// Đọc luồng SSE "event: …\ndata: …\n\n" từ POST /api/interpret
async function* readEvents(res: Response): AsyncGenerator<InterpretEvent> {
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buf += value;
    let end;
    while ((end = buf.indexOf("\n\n")) >= 0) {
      const chunk = buf.slice(0, end);
      buf = buf.slice(end + 2);
      const event = /^event: (.+)$/m.exec(chunk)?.[1];
      const data = /^data: (.+)$/m.exec(chunk)?.[1];
      if (event && data) yield { event, data: JSON.parse(data) } as InterpretEvent;
    }
  }
}

/** Luận giải một section (SPEC §7.3), hiển thị dần theo đoạn. `input` = query string của /chart; `question`, `history` cho section "ask". */
export function useInterpretation(input: string, section: SectionId, question?: string, history?: ChatTurn[]) {
  const [state, setState] = useState<InterpretState>(IDLE);
  const running = useRef(false);

  const start = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setState({ ...IDLE, status: "loading" });
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ input, section, ...(question && { question }), ...(history?.length && { history }) }),
      });
      if (!res.ok || !res.body) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error?.message ?? "Không luận giải được, vui lòng thử lại.");
      }
      for await (const e of readEvents(res)) {
        if (e.event === "validating") setState((s) => ({ ...s, status: "validating", paragraphs: [] }));
        if (e.event === "paragraph") setState((s) => ({ ...s, status: "loading", paragraphs: [...s.paragraphs, e.data.paragraph] }));
        if (e.event === "section_done")
          setState((s) => ({ ...s, status: "done", summary: e.data.summary_one_line, verseEntries: e.data.co_thu, source: e.data.source }));
        if (e.event === "error") setState((s) => ({ ...s, status: "error", error: e.data.message }));
      }
    } catch (err) {
      setState((s) => ({ ...s, status: "error", error: (err as Error).message }));
    } finally {
      running.current = false;
    }
  }, [input, section, question, history]);

  return { state, start };
}
