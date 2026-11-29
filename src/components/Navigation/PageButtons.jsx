export function PageButtons({ items, stripRef, centered, onSelect }) {
  return (
    <div
      ref={stripRef}
      className="no-scrollbar flex w-full touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain px-[calc(50%-2rem)] snap-x snap-mandatory pt-4 pb-2"
    >
      {items.map((item, index) => (
        <div key={item.key} className="w-16 shrink-0 snap-center snap-always px-1">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden={item.clone || undefined}
            aria-label={`Go to page ${item.number}`}
            aria-current={index === centered || undefined}
            onClick={() => onSelect(index)}
            className={`grid aspect-square w-full cursor-pointer place-items-center rounded-xl border text-sm font-medium text-stone-800 ${
              index === centered
                ? "border-stone-800 bg-white"
                : "border-stone-300 bg-white/70"
            }`}
          >
            {item.number}
          </button>
        </div>
      ))}
    </div>
  );
}
