import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"

/**
 * The pages repeat, with a full loop before and after the real ones, so a
 * scroll can travel into the next loop. The number row uses the same index:
 * moving either one moves the other. Landing on a repeated page jumps back
 * to the real page, which looks the same. A page about to appear is scrolled
 * to the top while it is still off screen.
 */
export function useLoopingScroller(pages) {
  const pageCount = pages.length
  const lead = pageCount
  const start = lead + 1
  const stack = useMemo(() => buildStack(pages, lead), [pages, lead])

  const scrollerRef = useRef(null)
  const stripRef = useRef(null)
  const indexRef = useRef(start)
  const restingRef = useRef(start)
  const stripLeadsRef = useRef(false)
  const [page, setPage] = useState(1)
  const [centered, setCentered] = useState(start)

  useLayoutEffect(() => {
    const carousel = scrollerRef.current
    const strip = stripRef.current
    carousel.scrollLeft = carousel.clientWidth * start
    strip.scrollLeft = itemStep(strip) * start
  }, [start])

  useEffect(() => {
    const carousel = scrollerRef.current
    const strip = stripRef.current
    let copying = null
    let step = itemStep(strip)

    function remember(index) {
      const nearest = Math.round(index)
      setCentered((current) => (current === nearest ? current : nearest))
    }

    function pin(index) {
      const section = carousel.children[index]
      if (section) section.scrollTop = 0

      const canonical = canonicalIndex(index, lead, pageCount)
      const twin = carousel.children[canonical]
      if (twin && canonical !== index) twin.scrollTop = 0
    }

    function pinArriving() {
      const width = carousel.clientWidth
      if (!width) return

      const raw = carousel.scrollLeft / width
      const resting = restingRef.current
      for (const index of [Math.floor(raw), Math.ceil(raw)]) {
        if (index !== resting) pin(index)
      }
    }

    function copyStrip(index) {
      if (!step) return
      const left = index * step
      if (Math.abs(strip.scrollLeft - left) <= 0.5) return
      copying = "strip"
      if (strip.style.scrollSnapType !== "none") strip.style.scrollSnapType = "none"
      strip.scrollLeft = left
    }

    function copyCarousel(index) {
      const width = carousel.clientWidth
      if (!width) return
      const left = index * width
      if (Math.abs(carousel.scrollLeft - left) <= 0.5) return
      copying = "carousel"
      carousel.scrollLeft = left
    }

    function onCarouselScroll() {
      pinArriving()
      if (copying === "carousel") {
        copying = null
        return
      }
      if (stripLeadsRef.current) return

      const width = carousel.clientWidth
      if (!width || !step) return
      const index = carousel.scrollLeft / width
      copyStrip(index)
      remember(index)
    }

    function onStripScroll() {
      if (copying === "strip") {
        copying = null
        return
      }

      stripLeadsRef.current = true
      if (!step) return
      const index = strip.scrollLeft / step
      copyCarousel(index)
      remember(index)
    }

    function finish(fromStrip) {
      if (fromStrip !== stripLeadsRef.current) return
      stripLeadsRef.current = false

      const width = carousel.clientWidth
      if (!width) return

      const canonical = canonicalIndex(Math.round(carousel.scrollLeft / width), lead, pageCount)
      pin(canonical)
      indexRef.current = canonical
      restingRef.current = canonical
      const pageNumber = canonical - lead
      setPage((current) => (current === pageNumber ? current : pageNumber))
      remember(canonical)

      if (Math.abs(carousel.scrollLeft - width * canonical) > 0.5) {
        carousel.scrollLeft = width * canonical
      }
      copyStrip(canonical)

      requestAnimationFrame(() => {
        if (!stripLeadsRef.current) strip.style.scrollSnapType = ""
      })
    }

    const unlisten = [
      on(carousel, "scroll", onCarouselScroll),
      on(carousel, "scrollend", () => finish(false)),
      on(strip, "scroll", onStripScroll),
      on(strip, "scrollend", () => finish(true)),
    ]

    let width = carousel.clientWidth
    const observer = new ResizeObserver(() => {
      const nextWidth = carousel.clientWidth
      const nextStep = itemStep(strip)
      const stepChanged = nextStep !== step
      step = nextStep

      if (nextWidth && nextWidth !== width) {
        width = nextWidth
        carousel.scrollLeft = nextWidth * indexRef.current
        return
      }

      if (stepChanged && !stripLeadsRef.current) copyStrip(indexRef.current)
    })
    observer.observe(carousel)
    observer.observe(strip)

    return () => {
      unlisten.forEach((stop) => stop())
      observer.disconnect()
    }
  }, [pageCount, lead])

  function go(direction) {
    const carousel = scrollerRef.current
    stripLeadsRef.current = false
    const strip = stripRef.current
    if (strip) strip.style.scrollSnapType = "none"

    const width = carousel.clientWidth
    let index = width ? Math.round(carousel.scrollLeft / width) : indexRef.current
    const canonical = canonicalIndex(index, lead, pageCount)
    if (width && canonical !== index) {
      carousel.scrollLeft = width * canonical
      index = canonical
    }

    moveTo(index + direction)
  }

  function moveTo(next) {
    const carousel = scrollerRef.current
    const canonical = canonicalIndex(next, lead, pageCount)
    const section = carousel.children[next]
    if (section) section.scrollTop = 0
    const twin = carousel.children[canonical]
    if (twin && canonical !== next) twin.scrollTop = 0

    indexRef.current = next
    setPage(canonical - lead)

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    carousel.scrollTo({
      left: carousel.clientWidth * next,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  return { stack, scrollerRef, stripRef, page, centered, go }
}

function buildStack(pages, lead) {
  const pageCount = pages.length
  return Array.from({ length: pageCount * 3 + 2 }, (_, index) => {
    const sequence = index - lead
    const page = pages[mod(sequence - 1, pageCount)]
    return {
      ...page,
      key: `seq-${sequence}`,
      clone: sequence < 1 || sequence > pageCount,
    }
  })
}

function canonicalIndex(index, lead, pageCount) {
  const sequence = index - lead
  const page = mod(sequence - 1, pageCount) + 1
  return page + lead
}

function itemStep(strip) {
  return strip.firstElementChild?.offsetWidth ?? 0
}

function mod(value, period) {
  return ((value % period) + period) % period
}

function on(el, event, handler) {
  if (event === "scrollend" && !("onscrollend" in window)) {
    let timer = 0
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(handler, 120)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener("scroll", onScroll)
    }
  }

  el.addEventListener(event, handler, event === "scroll" ? { passive: true } : undefined)
  return () => el.removeEventListener(event, handler)
}
