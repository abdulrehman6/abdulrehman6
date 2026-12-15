import "server-only"
import { cacheLife } from "next/cache"
import fallbackData from "@/data/github-fallback.json"
import { blurbs } from "@/lib/blurbs"
import type { GhEvent, GhRepo, GhUser, GithubBundle } from "@/lib/types"

const USER = "sajid-ahmed2816"
const ENDPOINT = "https://api.github.com"

/**
 * Homepages that answered with an error page when this profile was built.
 * A different URL on the repository still shows up.
 */
const closedHomepages = new Set([
  "https://react-portfolio-six-steel.vercel.app",
  "https://e-commerce-backend-rho-flame.vercel.app",
  "https://task-management-frontend-iota-pink.vercel.app",
  "https://task-management-backend-orcin-six.vercel.app",
  "https://client-management-dashboard-mu.vercel.app",
])

const clientDesk = "https://client-management-dashboard-obim.vercel.app"

function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  if (!trimmed) return null
  try {
    const url = new URL(trimmed)
    if (url.protocol !== "https:" && url.protocol !== "http:") return null
    return url.toString()
  } catch {
    return null
  }
}

function publicHomepage(name: string, homepage: string | null) {
  const normalized = homepage?.replace(/\/$/, "") ?? null
  if (
    name === "client-management-dashboard" &&
    (normalized === null ||
      normalized === "https://client-management-dashboard-mu.vercel.app")
  ) {
    return clientDesk
  }
  if (normalized && closedHomepages.has(normalized)) return null
  return homepage
}

function presentRepo(repo: GhRepo): GhRepo {
  const description = repo.description?.trim()
  const name = repo.name === USER ? "profile-readme" : repo.name
  return {
    ...repo,
    name,
    description:
      repo.name === USER
        ? "Profile repository for the GitHub README."
        : description || blurbs[repo.name] || null,
    homepage: publicHomepage(repo.name, repo.homepage),
  }
}

function presentBundle(
  source: GithubBundle["source"],
  fetchedAt: string,
  user: GhUser,
  repos: GhRepo[],
  events: GhEvent[],
): GithubBundle {
  return {
    source,
    fetchedAt,
    user,
    repos: repos.map(presentRepo),
    events,
  }
}

type RawRecord = Record<string, unknown>

function asRecord(value: unknown): RawRecord | null {
  return value && typeof value === "object" ? (value as RawRecord) : null
}

function asString(value: unknown) {
  return typeof value === "string" ? value : ""
}

function eventDetail(type: string, payload: RawRecord) {
  if (type === "PushEvent") {
    const commits = Array.isArray(payload.commits) ? payload.commits.length : 0
    const size = typeof payload.size === "number" ? payload.size : commits
    const ref = asString(payload.ref).replace("refs/heads/", "")
    if (size > 0) {
      const word = size === 1 ? "commit" : "commits"
      return ref ? `Pushed ${size} ${word} to ${ref}` : `Pushed ${size} ${word}`
    }
    return ref ? `Pushed to ${ref}` : "Pushed commits"
  }
  if (type === "CreateEvent") {
    const refType = asString(payload.ref_type) || "repository"
    const ref = asString(payload.ref)
    if (refType === "repository") return "Created a repository"
    return `Created ${refType} ${ref}`.trim()
  }
  if (type === "WatchEvent") return "Starred a repository"
  if (type === "ForkEvent") return "Forked a repository"
  if (type === "PublicEvent") return "Made a repository public"
  if (type === "IssuesEvent" || type === "PullRequestEvent") {
    const action = asString(payload.action) || "updated"
    const noun = type === "IssuesEvent" ? "an issue" : "a pull request"
    return `${action.charAt(0).toUpperCase()}${action.slice(1)} ${noun}`
  }
  if (type === "IssueCommentEvent") return "Commented on an issue"
  return type.replace(/Event$/, "") || "Activity"
}

function normalizeUser(value: unknown): GhUser {
  const user = asRecord(value)
  if (!user || asString(user.login) !== USER) {
    throw new Error("Unexpected GitHub profile")
  }
  const blog = safeHttpUrl(user.blog)
  return {
    login: USER,
    name: asString(user.name) || USER,
    bio: asString(user.bio),
    location: asString(user.location),
    blog,
    avatarUrl: safeHttpUrl(user.avatar_url) ?? "",
    htmlUrl: `https://github.com/${USER}`,
    publicRepos: typeof user.public_repos === "number" ? user.public_repos : 0,
    followers: typeof user.followers === "number" ? user.followers : 0,
    following: typeof user.following === "number" ? user.following : 0,
    createdAt: asString(user.created_at),
  }
}

function normalizeRepos(value: unknown): GhRepo[] {
  if (!Array.isArray(value)) throw new Error("Unexpected repository list")
  const repos: GhRepo[] = []
  for (const item of value) {
    const repo = asRecord(item)
    if (!repo) continue
    const name = asString(repo.name)
    const htmlUrl = safeHttpUrl(repo.html_url)
    if (!name || !htmlUrl || !htmlUrl.startsWith(`https://github.com/${USER}/`)) {
      continue
    }
    const description = asString(repo.description).replace(/\s+/g, " ").trim()
    repos.push({
      name,
      description: description
        ? description.length > 280
          ? `${description.slice(0, 277)}...`
          : description
        : null,
      language: asString(repo.language) || null,
      stars: typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
      forks: typeof repo.forks_count === "number" ? repo.forks_count : 0,
      fork: Boolean(repo.fork),
      homepage: safeHttpUrl(repo.homepage),
      pushedAt: asString(repo.pushed_at) || asString(repo.updated_at),
      htmlUrl,
    })
  }
  repos.sort((a, b) => (a.pushedAt < b.pushedAt ? 1 : -1))
  return repos
}

function normalizeEvents(value: unknown): GhEvent[] {
  if (!Array.isArray(value)) return []
  const events: GhEvent[] = []
  for (const item of value) {
    const event = asRecord(item)
    if (!event) continue
    const repo = asRecord(event.repo)
    const repoName = asString(repo?.name)
    if (!/^[\w.-]+\/[\w.-]+$/.test(repoName)) continue
    const payload = asRecord(event.payload) ?? {}
    const type = asString(event.type) || "Event"
    events.push({
      id: asString(event.id) || `${repoName}-${events.length}`,
      type,
      repoName,
      createdAt: asString(event.created_at),
      detail: eventDetail(type, payload),
    })
    if (events.length === 8) break
  }
  return events
}

async function readGithub(path: string) {
  const response = await fetch(`${ENDPOINT}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "mern-desk",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  return response.json() as Promise<unknown>
}

async function fetchLive(): Promise<GithubBundle> {
  const [user, repos, events] = await Promise.all([
    readGithub(`/users/${USER}`),
    readGithub(`/users/${USER}/repos?per_page=100&sort=pushed`),
    readGithub(`/users/${USER}/events/public?per_page=30`).catch(() => []),
  ])
  return presentBundle(
    "live",
    new Date().toISOString(),
    normalizeUser(user),
    normalizeRepos(repos),
    normalizeEvents(events),
  )
}

function savedBundle(): GithubBundle {
  const data = fallbackData as GithubBundle
  return presentBundle(
    "saved",
    data.fetchedAt,
    data.user,
    data.repos,
    data.events.slice(0, 8),
  )
}

export async function loadGithub(): Promise<GithubBundle> {
  "use cache"
  cacheLife("hours")
  try {
    return await fetchLive()
  } catch {
    return savedBundle()
  }
}
