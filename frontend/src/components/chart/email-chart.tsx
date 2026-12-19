"use client";

import { MailIcon, SendIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

/** Gửi lá số tới email người xem (POST /api/email): link mở lại, tóm tắt và các phần luận giải AI đã có. */
export function EmailChart({ input }: { input: string }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        <MailIcon />
        Gửi qua email
      </Button>
    );
  }

  const send = async () => {
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ input, email: email.trim(), website: trap }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error?.message ?? "Không gửi được email, vui lòng thử lại.");
      setStatus({ kind: "sent" });
    } catch (e) {
      setStatus({ kind: "error", message: (e as Error).message });
    }
  };

  return (
    <form
      className="w-full space-y-2 rounded-[var(--radius)] border border-wood bg-card p-4"
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
    >
      <label htmlFor="chart-email" className="block text-ui font-medium">
        Gửi lá số tới email
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="chart-email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="ten@vidu.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind !== "sending") setStatus({ kind: "idle" });
          }}
          className="sm:flex-1"
        />
        {/* Ô bẫy bot: người thật không thấy, không điền */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={trap} onChange={(e) => setTrap(e.target.value)} />
        <Button type="submit" disabled={status.kind === "sending" || status.kind === "sent"}>
          <SendIcon />
          {status.kind === "sending" ? "Đang gửi…" : "Gửi"}
        </Button>
      </div>
      <p className="text-caption text-ink-soft" role="status">
        {status.kind === "sent"
          ? "Đã gửi. Nếu không thấy trong hộp thư đến, xem thêm mục thư rác."
          : status.kind === "error"
            ? <span className="text-destructive">{status.message}</span>
            : "Email gồm link mở lại lá số, phần tóm tắt và các phần luận giải AI đã mở. Không lưu địa chỉ email của bạn."}
      </p>
    </form>
  );
}
