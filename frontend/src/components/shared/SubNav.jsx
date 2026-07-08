import { useEffect, useState } from "react";

// Sticky anchor sub-navigation for single-scroll pages.
export function SubNav({ items, testid = "sub-nav" }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const handler = () => {
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= 160) current = it.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", handler);
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [items]);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      data-testid={testid}
      className="sticky top-[76px] z-30 -mx-6 mb-4 border-y border-white/10 bg-navy/85 px-6 py-3 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => go(it.id)}
            data-testid={`subnav-${it.id}`}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              active === it.id
                ? "bg-electric text-white shadow-[0_0_14px_rgba(15,117,188,0.4)]"
                : "text-gray-400 hover:text-cyan"
            }`}
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  );
}
