import { InterpretationBlock } from "@/components/chart/interpretation";
import { StarName } from "@/components/chart/palace-cell";
import { KbBody } from "@/components/chart/kb-body";
import { SealBadge } from "@/components/ornaments/seal-badge";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { periodInfo, palaceFacts } from "@/lib/chart/facts";
import { type KbMap, starPalaceKeys } from "@/lib/chart/kb";
import { BRANCH_LABEL, BRIGHTNESS_LABEL, PALACE_LABEL, STAR_LABEL, STEM_LABEL, patternLabel, patternNoteLabel, starLabel, comboTitle } from "@/lib/chart/labels";
import type { Branch, Chart, RuleMatch, Star, ComboMatch } from "@/lib/chart/types";
import type { SectionId } from "@/lib/interpret/types";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2 border-t border-wood pt-4 first:border-t-0 first:pt-0">
      <h3 className="font-serif text-lg font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function StarList({ stars, empty = "Không có" }: { stars: Star[]; empty?: string }) {
  if (!stars.length) return <span className="text-ink-soft">{empty}</span>;
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {stars.map((s, i) => (
        <StarName key={`${s.id}-${i}`} star={s} />
      ))}
    </span>
  );
}

const Pending = ({ children }: { children: React.ReactNode }) => <p className="text-ui text-ink-soft italic">{children}</p>;

function PatternList({ matches, kb }: { matches: RuleMatch[]; kb: KbMap | null }) {
  return (
    <ul className="space-y-4">
      {matches.map((m) => (
        <li key={m.rule_id} className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{patternLabel(m.rule_id)}</span>
            {m.effects.map((e) => (
              <Badge key={e.note_key} variant={e.effect === "raise" ? "secondary" : "outline"}>
                {e.effect === "raise" ? "▲" : "▼"} {patternNoteLabel(e.note_key)}
              </Badge>
            ))}
            {m.status === "draft" && <span className="text-caption text-ink-soft">(định nghĩa nháp)</span>}
          </div>
          {kb?.[m.name_key] && <KbBody body={kb[m.name_key].body} className="text-ui" />}
          {m.effects.map((e) => kb?.[e.note_key] && <KbBody key={e.note_key} body={kb[e.note_key].body} className="text-ui text-ink-soft" />)}
        </li>
      ))}
    </ul>
  );
}

// So đại hạn của cung với tuổi âm ở năm xem
function decadeStatus(age: number, [from, to]: [number, number]) {
  if (age < from) return " (chưa tới)";
  if (age > to) return " (đã qua)";
  return ` (đang chạy, ${age} tuổi)`;
}

// Nội dung KB đang là bản nháp chưa duyệt (docs/open-questions.md K1)
const DraftNote = () => <p className="text-caption text-ink-soft italic">Nội dung tham khảo, bản nháp chưa được duyệt.</p>;

/** Giải thích một cung (SPEC §3.4): facts → cách cục → ý nghĩa → luận giải AI. */
export function PalacePanel({
  chart,
  matches,
  combos,
  kb,
  branch,
  onSelect,
  hideHeader,
  input,
}: {
  chart: Chart;
  matches: RuleMatch[] | null;
  combos: ComboMatch[] | null;
  kb: KbMap | null;
  branch: Branch;
  onSelect?: (branch: Branch) => void;
  hideHeader?: boolean;
  input?: string; // query string /chart — có thì hiện luận giải AI
}) {
  const f = palaceFacts(chart, branch);
  const { palace } = f;

  return (
    <div className="space-y-4 text-ui">
      {!hideHeader && (
        <header className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-serif text-h2 font-bold text-cinnabar-text">Cung {PALACE_LABEL[palace.name]}</h2>
            {palace.is_body && <Badge variant="outline">Thân cư</Badge>}
          </div>
          <p className="text-ink-soft">
            {STEM_LABEL[palace.stem]} {BRANCH_LABEL[palace.branch]} · Đại hạn {f.decade[0]}–{f.decade[1]} tuổi
            {decadeStatus(periodInfo(chart).age, f.decade)} · Tiểu hạn {BRANCH_LABEL[palace.minor_limit_branch]}
          </p>
        </header>
      )}

      {kb?.[`palace.${palace.name}`] && <KbBody body={kb[`palace.${palace.name}`].body} />}

      <Tabs defaultValue="stars" className="gap-4">
        <div className="-mx-1 overflow-x-auto px-1">
          <TabsList variant="line" className="h-auto w-max min-w-full justify-start gap-1 border-b border-wood pb-0">
            {[
              ["stars", "Sao"],
              ["trine", "Tam phương"],
              ["patterns", "Cách cục"],
              ["meaning", "Ý nghĩa sao"],
              ["period", "Vận hạn"],
              ...(input ? [["ai", "Luận giải AI"]] : []),
            ].map(([v, label]) => (
              <TabsTrigger
                key={v}
                value={v}
                className="h-auto flex-none px-3 py-2 font-serif text-base data-active:text-cinnabar-text group-data-[variant=line]/tabs-list:data-active:after:bg-cinnabar after:-bottom-px"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value="stars" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
        <Section title="Chính tinh">
          {f.majors.length ? (
            <ul className="space-y-1">
              {f.majors.map((s) => (
                <li key={s.id} className="text-base font-semibold">
                  <StarName star={s} />
                  {s.brightness && <span className="font-normal text-ink-soft"> · {BRIGHTNESS_LABEL[s.brightness].name}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Vô Chính Diệu. Mượn chính tinh cung xung chiếu ({BRANCH_LABEL[f.noMainStar!.from]}):{" "}
              <StarList stars={f.noMainStar!.stars} empty="cũng không có chính tinh" />
            </p>
          )}
        </Section>

        <Section title="Phụ tinh">
          <dl className="grid gap-2 sm:grid-cols-[6rem_1fr]">
            <dt className="text-ink-soft">Sao tốt</dt>
            <dd>
              <StarList stars={f.good} />
            </dd>
            <dt className="text-ink-soft">Sao xấu</dt>
            <dd>
              <StarList stars={f.bad} />
            </dd>
            {f.flowing.length > 0 && (
              <>
                <dt className="text-ink-soft">Lưu niên</dt>
                <dd>
                  <StarList stars={f.flowing} />
                </dd>
              </>
            )}
          </dl>
        </Section>

        <Section title="Tứ Hóa, Tuần, Triệt">
          <dl className="grid gap-2 sm:grid-cols-[6rem_1fr]">
            <dt className="text-ink-soft">Tứ Hóa</dt>
            <dd>
              <StarList stars={f.transformations} />
            </dd>
            <dt className="text-ink-soft">Tuần / Triệt</dt>
            <dd className="flex gap-2">
              {f.voids.length ? (
                f.voids.map((t) => (
                  <SealBadge key={t} className="text-sm">
                    {t === "tuan" ? "Tuần" : "Triệt"}
                  </SealBadge>
                ))
              ) : (
                <span className="text-ink-soft">Không bị án ngữ</span>
              )}
            </dd>
          </dl>
          {f.transformations.map((s) => {
            const entry = kb?.[`${s.id}.${palace.name}`];
            return entry && <KbBody key={s.id} body={entry.body} className="text-ui" />;
          })}
        </Section>

        </TabsContent>
        <TabsContent value="trine" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
        <Section title="Tam phương tứ chính">
          <ul className="space-y-1">
            {f.trinePalaces.map(({ role, palace: p }) => {
              const majors = p.stars.filter((s) => s.kind === "main");
              return (
                <li key={p.branch}>
                  <button
                    type="button"
                    onClick={() => onSelect?.(p.branch)}
                    className="grid w-full grid-cols-[6rem_1fr] gap-2 rounded-[var(--radius)] px-1 py-0.5 text-left hover:bg-muted"
                  >
                    <span className="text-ink-soft">{role === "trine" ? "Tam hợp" : "Xung chiếu"}</span>
                    <span>
                      <span className="font-medium">
                        {PALACE_LABEL[p.name]} ({BRANCH_LABEL[p.branch]})
                      </span>
                      {": "}
                      {majors.length ? majors.map((s) => starLabel(s)).join(", ") : "VCD"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="text-caption text-ink-soft">
            Sát tinh hội chiếu:{" "}
            {f.maleficConvergence.length
              ? f.maleficConvergence.map(({ star, branch: b }) => `${starLabel(star)} (${BRANCH_LABEL[b]})`).join(", ")
              : "không có"}
          </p>
        </Section>

        </TabsContent>
        <TabsContent value="patterns" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
        <Section title="Cách cục">
          {matches === null ? (
            <Pending>Không tải được cách cục.</Pending>
          ) : (
            (() => {
              const here = matches.filter((m) => m.branch === palace.branch);
              return here.length ? <PatternList matches={here} kb={kb} /> : <Pending>Không có cách cục nào xét tại cung này.</Pending>;
            })()
          )}
        </Section>

        {kb && combos?.some((t) => t.branch === palace.branch && kb[t.key]) && (
          <Section title="Tổ hợp sao tại cung">
            <div className="space-y-4">
              {combos
                .filter((t) => t.branch === palace.branch && kb[t.key])
                .map((t) => (
                  <div key={t.key} className="space-y-1">
                    <h4 className="font-semibold">{comboTitle(t.key)}</h4>
                    <KbBody body={kb[t.key].body} />
                  </div>
                ))}
            </div>
          </Section>
        )}

        </TabsContent>
        <TabsContent value="meaning" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
        <Section title="Ý nghĩa sao trong cung">
          {kb === null ? (
            <Pending>Không tải được nội dung.</Pending>
          ) : (
            <div className="space-y-4">
              {starPalaceKeys(chart, branch).map(({ star, key, borrowed }) => (
                <div key={key} className="space-y-1">
                  <h4 className="font-semibold">
                    {STAR_LABEL[star]}
                    {borrowed && <span className="font-normal text-ink-soft"> (mượn từ cung xung chiếu)</span>}
                  </h4>
                  {kb[key] ? <KbBody body={kb[key].body} /> : <Pending>Chưa có nội dung.</Pending>}
                </div>
              ))}
              <DraftNote />
            </div>
          )}
        </Section>

        </TabsContent>
        <TabsContent value="period" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
        <Section title="Vận hạn">
          {(() => {
            const period = periodInfo(chart);
            const current = period.decade?.branch === palace.branch;
            const isMinorLimit = period.minorLimit.branch === palace.branch;
            const decadeEntry = kb?.[`decade.${palace.name}`];
            const minorLimitEntry = kb?.[`minor_limit.${palace.name}`];
            return (
              <div className="space-y-3">
                <p className="font-medium">
                  Đại hạn {f.decade[0]}–{f.decade[1]} tuổi
                  {current && <Badge className="ml-2">Đang chạy · {period.age} tuổi</Badge>}
                  {isMinorLimit && <Badge variant="secondary" className="ml-2">Tiểu hạn năm {chart.center.view_year}</Badge>}
                </p>
                {decadeEntry && <KbBody body={decadeEntry.body} className="text-ui" />}
                {isMinorLimit && minorLimitEntry && <KbBody body={minorLimitEntry.body} className="text-ui" />}
                {kb?.["period.guide"] && (
                  <details className="text-ui">
                    <summary className="cursor-pointer text-ink-soft">Cách luận hạn</summary>
                    <KbBody body={kb["period.guide"].body} className="mt-2 text-ui" />
                  </details>
                )}
              </div>
            );
          })()}
        </Section>

        </TabsContent>

        {input && (
          <TabsContent value="ai" forceMount className="space-y-4 text-ui data-[state=inactive]:hidden">
            <InterpretationBlock
              key={f.palace.name}
              input={input}
              section={`palace.${f.palace.name}` as SectionId}
              startLabel="Luận giải AI cho cung này"
              onSelectPalace={onSelect && ((name) => onSelect(chart.palaces.find((p) => p.name === name)!.branch))}
            />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
