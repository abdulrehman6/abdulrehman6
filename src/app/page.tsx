import { Suspense } from "react"
import { Contact } from "@/components/contact"
import { Featured } from "@/components/featured"
import { GithubPanel, GithubPanelFallback } from "@/components/github-panel"
import { Hero } from "@/components/hero"
import { NowAndSkills } from "@/components/now-and-skills"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-md focus:bg-copper focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <NowAndSkills />
        <Featured />
        <Suspense fallback={<GithubPanelFallback />}>
          <GithubPanel />
        </Suspense>
      </main>
      <Contact />
    </>
  )
}
