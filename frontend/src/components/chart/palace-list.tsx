import { PalacePanel } from "@/components/chart/palace-panel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { palacesFromLife } from "@/lib/chart/facts";
import { BRANCH_LABEL, PALACE_LABEL, starLabel } from "@/lib/chart/labels";
import type { KbMap } from "@/lib/chart/kb";
import type { Branch, Chart, RuleMatch, ComboMatch } from "@/lib/chart/types";

/** Danh sách 12 cung dạng accordion cho mobile (SPEC §3.3). */
export function PalaceList({
  chart,
  matches,
  combos,
  kb,
  selected,
  onSelect,
  input,
}: {
  chart: Chart;
  matches: RuleMatch[] | null;
  combos: ComboMatch[] | null;
  kb: KbMap | null;
  selected: Branch;
  onSelect: (branch: Branch) => void;
  input?: string;
}) {
  return (
    <Accordion type="single" collapsible value={selected} onValueChange={(v) => v && onSelect(v as Branch)}>
      {palacesFromLife(chart).map((p) => {
        const majors = p.stars.filter((s) => s.kind === "main");
        return (
          <AccordionItem key={p.branch} value={p.branch}>
            <AccordionTrigger>
              <span className="flex flex-col gap-0.5">
                <span className="font-serif text-lg font-bold text-cinnabar-text">
                  {PALACE_LABEL[p.name]}
                  <span className="ml-2 font-sans text-caption font-normal text-ink-soft">
                    {BRANCH_LABEL[p.branch]}
                    {p.is_body && " · Thân cư"}
                  </span>
                </span>
                <span className="text-ui font-medium">{majors.length ? majors.map((s) => starLabel(s)).join(", ") : "Vô Chính Diệu"}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <PalacePanel chart={chart} matches={matches} combos={combos} kb={kb} branch={p.branch} onSelect={onSelect} hideHeader input={input} />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
