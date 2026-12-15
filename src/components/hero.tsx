import { buttonVariants } from "@/components/ui/button"
import { profile } from "@/lib/content"
import { cn } from "cn"

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[200px_1fr] lg:gap-16">
      <div className="flex items-center gap-5 lg:flex-col lg:items-start">
        <div
          aria-hidden
          className="grid size-24 place-items-center rounded-full bg-copper font-display text-4xl text-primary-foreground ring-4 ring-background shadow-[0_0_0_1px_var(--border)] sm:size-32 sm:text-5xl lg:size-40 lg:text-6xl"
        >
          {profile.initials}
        </div>
        <div className="space-y-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <p>{profile.location}, Pakistan</p>
          <p className="normal-case tracking-normal">{profile.phoneDisplay}</p>
          <p className="normal-case tracking-normal">{profile.email}</p>
        </div>
      </div>

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
          AI/ML engineer · MERN stack developer
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
          I build the interface and the API together, from Karachi. The public
          work is MERN applications, plus a first machine-learning notebook.
        </p>
        <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-muted-foreground">
          AI/ML Engineer · MERN Stack Developer · Frontend · React · Backend · Node.js
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
            href={`mailto:${profile.email}`}
          >
            Email Abdul
          </a>
          <a
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 px-4",
            )}
            href={profile.phoneHref}
          >
            {profile.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
