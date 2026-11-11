import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-w-0 rounded-[var(--radius)] border border-wood bg-paper-raised px-4 py-2 text-base text-ink shadow-xs transition-colors outline-none placeholder:text-ink-soft hover:border-gilt focus-visible:border-cinnabar focus-visible:ring-3 focus-visible:ring-cinnabar/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-cinnabar aria-invalid:ring-3 aria-invalid:ring-cinnabar/20 md:text-ui",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
