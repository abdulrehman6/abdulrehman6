import { Badge } from "@/components/ui/badge"
import { featured } from "@/lib/content"

export function Featured() {
  return (
    <section
      id="work"
      className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-foreground/15 pb-3">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
          Selected work
        </h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Six public repositories, written up from their own READMEs.
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {featured.map((project, index) => (
          <li
            key={project.title}
            className={
              index === 0
                ? "rounded-2xl border border-border bg-card p-6 md:col-span-2 md:p-8"
                : "rounded-2xl border border-border bg-card p-6"
            }
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
              {project.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-balance sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Badge variant="secondary" className="rounded-full px-2.5">
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-foreground underline decoration-copper/60 underline-offset-4 hover:decoration-copper"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
