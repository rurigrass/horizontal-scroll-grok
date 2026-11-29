export function PageTitle({ page }) {
  return (
    <p
      aria-live="polite"
      className="text-center text-sm font-medium tracking-wide text-stone-800"
    >
      Page {page}
    </p>
  )
}
