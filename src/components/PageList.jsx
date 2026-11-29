import { memo } from "react"
import { pageInsetX } from "../layout"
import { Box } from "./Box"

// Memoised: the pages never change, so navigating does not re-render them.
export const PageList = memo(function PageList({ items, scrollerRef }) {
  return (
    <div ref={scrollerRef} className="no-scrollbar flex min-h-0 flex-1 overflow-hidden">
      {items.map((page) => (
        <section
          key={page.key}
          aria-hidden={page.clone || undefined}
          aria-label={page.clone ? undefined : `Page ${page.number}`}
          className={`h-full w-full min-h-0 min-w-full shrink-0 overflow-x-hidden overflow-y-auto overscroll-y-contain bg-stone-100 [container-type:size] ${pageInsetX} pb-4 sm:pb-6`}
        >
          <div className="space-y-3 overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
            {page.boxes.map((box) => (
              <Box
                key={box.place}
                number={page.number}
                name={page.name}
                place={box.place}
                className={box.className}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
})
