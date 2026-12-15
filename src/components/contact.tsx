import { profile } from "@/lib/content"

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: profile.login, href: profile.github },
  { label: "LinkedIn", value: "sajid-ahmed", href: profile.linkedin },
  { label: "Discord", value: profile.discordHandle, href: profile.discord },
  { label: "Portfolio", value: "sajid-mern-dev.vercel.app", href: profile.portfolio },
]

export function Contact() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
          Contact
        </p>
        <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
          Feel free to reach me about MERN work.
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noreferrer" })}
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
          © 2026 Sajid Ahmed. Karachi.
        </p>
      </div>
    </footer>
  )
}
