export type GhUser = {
  login: string
  name: string
  bio: string
  location: string
  blog: string | null
  avatarUrl: string
  htmlUrl: string
  publicRepos: number
  followers: number
  following: number
  createdAt: string
}

export type GhRepo = {
  name: string
  description: string | null
  language: string | null
  stars: number
  forks: number
  fork: boolean
  homepage: string | null
  pushedAt: string
  htmlUrl: string
}

export type GhEvent = {
  id: string
  type: string
  repoName: string
  createdAt: string
  detail: string
}

export type GithubBundle = {
  source: "live" | "saved"
  fetchedAt: string
  user: GhUser
  repos: GhRepo[]
  events: GhEvent[]
}
