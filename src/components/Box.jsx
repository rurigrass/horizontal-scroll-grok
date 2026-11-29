export function Box({ number, name, place, className }) {
  return (
    <article
      aria-label={`${name} ${place}`}
      className={`flex h-[calc(100cqh-var(--spacing)*3)] shrink-0 flex-col items-center justify-center ${className}`}
    >
      <p className="text-7xl font-semibold tracking-tight tabular-nums sm:text-8xl">
        {number}
      </p>
      <p className="mt-2 text-lg font-medium tracking-wide uppercase opacity-80">
        {name}
      </p>
      <p className="mt-1 text-sm font-semibold tracking-[0.2em] uppercase opacity-70">
        {place}
      </p>
    </article>
  )
}
