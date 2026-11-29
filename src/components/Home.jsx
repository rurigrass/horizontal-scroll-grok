import { useCallback } from "react"
import { pages } from "../pages"
import { useLoopingScroller } from "../hooks/useLoopingScroller"
import { Navigation } from "./Navigation"
import { PageList } from "./PageList"

export function Home() {
  const { stack, scrollerRef, stripRef, page, centered, go, goTo } = useLoopingScroller(pages)
  const onPrevious = useCallback(() => go(-1), [go])
  const onNext = useCallback(() => go(1), [go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Pages"
      className="flex h-full min-h-0 flex-col"
    >
      <Navigation
        page={page}
        items={stack}
        stripRef={stripRef}
        centered={centered}
        onPrevious={onPrevious}
        onNext={onNext}
        onSelect={goTo}
      />
      <PageList items={stack} scrollerRef={scrollerRef} />
    </section>
  )
}
