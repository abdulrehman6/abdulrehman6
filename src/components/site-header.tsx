import { profile } from "@/lib/content"

const links = [
  { href: "#work", label: "Work" },
  { href: "#repositories", label: "Repositories" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <a href="#content" className="group flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-md bg-copper font-mono text-xs font-semibold text-primary-foreground">
            SA
          </span>
          <span className="text-sm font-medium tracking-tight">
            {profile.name}
            <span className="ml-2 hidden font-mono text-xs font-normal text-muted-foreground sm:inline">
              {profile.location}
            </span>
          </span>
        </a>
        <nav aria-label="Page" className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
