import { RepoBrowser } from "@/components/repo-browser"
import { languageColors } from "@/lib/content"
import { formatDay, formatStamp } from "@/lib/format"
import { loadGithub } from "@/lib/github"

export async function GithubPanel() {
  const github = await loadGithub()
  const { user, repos, events } = github

  const counts = new Map<string, number>()
  for (const repo of repos) {
    const key = repo.language ?? "Other"
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const segments = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const total = repos.length || 1

  return (
    <section
      id="repositories"
      className="scroll-mt-20 border-t border-border/80 bg-card/30"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-foreground/15 pb-3">
          <div>
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
              Public repositories
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {github.source === "live"
                ? "Read from the public GitHub profile and kept for about an hour."
                : "GitHub did not answer, so this is a saved copy of the public profile."}{" "}
              Updated {formatStamp(github.fetchedAt)}.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4 text-right">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Repos
              </dt>
              <dd className="font-display text-3xl">{user.publicRepos}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Followers
              </dt>
              <dd className="font-display text-3xl">{user.followers}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Following
              </dt>
              <dd className="font-display text-3xl">{user.following}</dd>
            </div>
          </dl>
        </div>

        <div className="mb-8">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Primary language
          </p>
          <div
            className="flex h-3 overflow-hidden rounded-full bg-muted"
            role="img"
            aria-label={segments
              .map(([name, count]) => `${name} ${count}`)
              .join(", ")}
          >
            {segments.map(([name, count]) => (
              <span
                key={name}
                style={{
                  width: `${(count / total) * 100}%`,
                  backgroundColor: languageColors[name] ?? "#8a8175",
                }}
              />
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {segments.map(([name, count]) => (
              <li key={name} className="flex items-center gap-1.5">
                <span
                  className="inline-block size-2 rounded-full"
                  style={{ backgroundColor: languageColors[name] ?? "#8a8175" }}
                  aria-hidden
                />
                {name} · {count}
              </li>
            ))}
          </ul>
        </div>

        <RepoBrowser repos={repos} />

        <div className="mt-14">
          <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
            Recent public activity
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Times are in Karachi (PKT).
          </p>
          {events.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-dashed border-border px-5 py-8 text-sm text-muted-foreground">
              No recent public events came back from GitHub.
            </p>
          ) : (
            <ol className="mt-5 space-y-3">
              {events.map((event) => (
                <li
                  key={event.id}
                  className="grid gap-1 rounded-xl border border-border bg-card px-4 py-3 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <p className="text-sm">
                    <span className="text-foreground">{event.detail}</span>
                    <span className="text-muted-foreground"> · </span>
                    <a
                      href={`https://github.com/${event.repoName}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm underline decoration-copper/40 underline-offset-4 hover:decoration-copper"
                    >
                      {event.repoName.split("/")[1] === "sajid-ahmed2816"
                        ? "profile-readme"
                        : event.repoName.split("/")[1]}
                    </a>
                  </p>
                  <time
                    dateTime={event.createdAt}
                    className="font-mono text-xs text-muted-foreground"
                  >
                    {formatDay(event.createdAt)}
                  </time>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}

export function GithubPanelFallback() {
  return (
    <section
      id="repositories"
      className="scroll-mt-20 border-t border-border/80 bg-card/30"
      aria-busy="true"
      aria-label="Loading repositories"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-8 h-16 max-w-md animate-pulse rounded-xl bg-muted" />
        <div className="h-3 animate-pulse rounded-full bg-muted" />
        <div className="mt-8 space-y-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
