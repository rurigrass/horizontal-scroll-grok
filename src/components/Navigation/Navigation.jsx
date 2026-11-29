import { ArrowButton } from "./ArrowButton";
import { PageButtons } from "./PageButtons";
import { PageTitle } from "./PageTitle";

export function Navigation({ page, items, stripRef, centered, onPrevious, onNext, onSelect }) {
  return (
    <nav
      aria-label="Page navigation"
      className="relative z-10 flex shrink-0 flex-col bg-transparent"
    >
      <PageButtons items={items} stripRef={stripRef} centered={centered} onSelect={onSelect} />
      <div className="grid grid-cols-[auto_1fr_auto] items-center pb-3 px-4">
        <ArrowButton
          direction="left"
          label="Previous page"
          onClick={onPrevious}
        />
        <PageTitle page={page} />
        <ArrowButton direction="right" label="Next page" onClick={onNext} />
      </div>
    </nav>
  );
}
