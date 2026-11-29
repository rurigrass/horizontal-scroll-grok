export function PageButtons({ items, stripRef, centered }) {
  return (
    <div
      ref={stripRef}
      className="no-scrollbar flex w-full touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain px-[calc(50%-2rem)] snap-x snap-mandatory pt-4 pb-2"
    >
      {items.map((item, index) => (
        <div key={item.key} className="w-16 shrink-0 snap-center snap-always px-1">
          <div
            aria-hidden={item.clone || undefined}
            className={`grid aspect-square place-items-center rounded-xl border text-sm font-medium text-stone-800 ${
              index === centered
                ? "border-stone-800 bg-white"
                : "border-stone-300 bg-white/70"
            }`}
          >
            {item.number}
          </div>
        </div>
      ))}
    </div>
  );
}
