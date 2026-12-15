"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error.digest ?? "profile-error")
  }, [error])

  return (
    <main className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-4 px-6 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
        Profile
      </p>
      <h1 className="font-display text-4xl tracking-tight">
        This page did not finish loading.
      </h1>
      <p className="text-muted-foreground">
        The public GitHub profile is still available if you need it right now.
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <a
          href="https://github.com/sajid-ahmed2816"
          className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-sm"
        >
          Open GitHub
        </a>
      </div>
    </main>
  )
}
