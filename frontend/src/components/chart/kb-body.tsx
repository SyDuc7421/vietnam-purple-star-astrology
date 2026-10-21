import { parseKbBody } from "@/lib/chart/kb";
import { cn } from "@/lib/utils";

/** Nội dung một entry knowledge base (Markdown tối thiểu: đoạn + in đậm). */
export function KbBody({ body, className }: { body: string; className?: string }) {
  return (
    <div className={cn("space-y-2 font-reading text-body", className)}>
      {parseKbBody(body).map((para, i) => (
        <p key={i}>
          {para.map((part, j) => (part.bold ? <strong key={j} className="font-sans font-semibold">{part.text}</strong> : part.text))}
        </p>
      ))}
    </div>
  );
}
