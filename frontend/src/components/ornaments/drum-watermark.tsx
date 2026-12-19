import { cn } from "@/lib/utils";

const DRUM_MASK = "bg-gilt mask-contain mask-center mask-no-repeat mask-[url(/assets/trong-dong-mask.svg)]";

export function DrumWatermark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("pointer-events-none block aspect-square opacity-10", DRUM_MASK, className)} />;
}

export function DrumLoader({ label, className, iconClassName }: { label: string; className?: string; iconClassName?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-3 text-ui text-ink-soft", className)}>
      <span aria-hidden="true" className={cn("block size-8 shrink-0 animate-drum-spin opacity-70", DRUM_MASK, iconClassName)} />
      <span>{label}</span>
    </span>
  );
}
