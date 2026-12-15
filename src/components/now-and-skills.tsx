import { Badge } from "@/components/ui/badge"
import { now, skillGroups } from "@/lib/content"

export function NowAndSkills() {
  return (
    <>
      <section
        aria-labelledby="now-heading"
        className="mx-auto max-w-6xl px-5 pb-16 sm:px-8"
      >
        <h2 id="now-heading" className="sr-only">
          Currently
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {now.map((item, index) => (
            <li
              key={item.label}
              className="rounded-2xl border border-border bg-card/80 p-5 shadow-[inset_0_1px_0_oklch(1_0_0_/_0.6)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
                0{index + 1} · {item.label}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-balance">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="skills"
        className="scroll-mt-20 border-y border-border/80 bg-card/40"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
              Skills and tools
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge
                        variant="outline"
                        className="h-7 rounded-full border-border bg-background px-3 text-sm text-foreground"
                      >
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
