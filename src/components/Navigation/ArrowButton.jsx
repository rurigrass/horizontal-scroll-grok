export function ArrowButton({ direction, label, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full bg-white/95 text-stone-900 shadow-md transition hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
    >
      <ArrowIcon direction={direction} />
    </button>
  )
}

function ArrowIcon({ direction }) {
  const points = direction === "left" ? "15 6 9 12 15 18" : "9 6 15 12 9 18"

  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
