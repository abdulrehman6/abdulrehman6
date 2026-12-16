import { profile } from "@/lib/content"

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phoneDisplay, href: profile.phoneHref },
  { label: "Website", value: "abdulrehman.cc", href: profile.website },
  { label: "GitHub", value: "abdulrehman6", href: profile.github },
]

export function Contact() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
          Contact
        </p>
        <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
          Feel free to reach me about backend and AI work.
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className="block rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-copper/50"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {link.label}
                </span>
                <span className="mt-1 block text-sm font-medium break-all">
                  {link.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">
          © 2026 {profile.name}. Lahore.
        </p>
      </div>
    </footer>
  )
}
