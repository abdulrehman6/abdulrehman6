"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { languageColors } from "@/lib/content"
import { formatDay } from "@/lib/format"
import type { GhRepo } from "@/lib/types"

type SortKey = "recent" | "name"

export function RepoBrowser({ repos }: { repos: GhRepo[] }) {
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("All")
  const [sort, setSort] = useState<SortKey>("recent")

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    for (const repo of repos) {
      const key = repo.language ?? "Other"
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [repos])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const matched = repos.filter((repo) => {
      const repoLanguage = repo.language ?? "Other"
      if (language !== "All" && repoLanguage !== language) return false
      if (!needle) return true
      const haystack = `${repo.name} ${repo.description ?? ""}`.toLowerCase()
      return haystack.includes(needle)
    })
    if (sort === "name") {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name))
    }
    return matched
  }, [language, query, repos, sort])

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="repo-search"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Search
          </label>
          <Input
            id="repo-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name or description"
            className="h-10 bg-background"
          />
        </div>
        <div className="flex gap-2" role="group" aria-label="Sort repositories">
          <Button
            type="button"
            size="lg"
            variant={sort === "recent" ? "default" : "outline"}
            className="h-10"
            aria-pressed={sort === "recent"}
            onClick={() => setSort("recent")}
          >
            Recent
          </Button>
          <Button
            type="button"
            size="lg"
            variant={sort === "name" ? "default" : "outline"}
            className="h-10"
            aria-pressed={sort === "name"}
            onClick={() => setSort("name")}
          >
            Name
          </Button>
        </div>
      </div>

      <div
        className="mt-4 flex gap-2 overflow-x-auto pb-1"
        role="group"
        aria-label="Filter by language"
      >
        <FilterChip
          label="All"
          count={repos.length}
          active={language === "All"}
          onClick={() => setLanguage("All")}
        />
        {languages.map(([name, count]) => (
          <FilterChip
            key={name}
            label={name}
            count={count}
            active={language === name}
            onClick={() => setLanguage(name)}
          />
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {visible.length === repos.length
          ? `${repos.length} public repositories`
          : `${visible.length} of ${repos.length} repositories`}
      </p>

      {visible.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-border px-5 py-10 text-center">
          <p className="font-display text-2xl">No match</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Nothing in the public list matches that search
            {language !== "All" ? ` in ${language}` : ""}.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => {
              setQuery("")
              setLanguage("All")
            }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {visible.map((repo) => (
            <li key={repo.name} className="px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-medium text-foreground underline decoration-transparent underline-offset-4 hover:decoration-copper sm:text-base"
                >
                  {repo.name}
                </a>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span
                    className="inline-block size-2 rounded-full"
                    style={{
                      backgroundColor:
                        languageColors[repo.language ?? ""] ?? "var(--muted-foreground)",
                    }}
                    aria-hidden
                  />
                  {repo.language ?? "Other"}
                  {repo.pushedAt ? <span>· {formatDay(repo.pushedAt)}</span> : null}
                </p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {repo.description ?? "No description on GitHub."}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                {repo.name === "sajid-ahmed2816" ? (
                  <Badge variant="outline" className="rounded-full">
                    Profile README
                  </Badge>
                ) : null}
                {repo.fork ? (
                  <Badge variant="outline" className="rounded-full">
                    Fork
                  </Badge>
                ) : null}
                {repo.stars > 0 ? (
                  <span className="text-muted-foreground">{repo.stars} stars</span>
                ) : null}
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-medium underline decoration-copper/50 underline-offset-4 hover:decoration-copper"
                >
                  Source
                </a>
                {repo.homepage ? (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center font-medium underline decoration-copper/50 underline-offset-4 hover:decoration-copper"
                  >
                    Live
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function FilterChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "default" : "outline"}
      className="h-8 shrink-0 rounded-full px-3"
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
      <span className={active ? "text-primary-foreground/80" : "text-muted-foreground"}>
        {count}
      </span>
    </Button>
  )
}
