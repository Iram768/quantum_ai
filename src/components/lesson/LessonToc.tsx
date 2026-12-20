import { List } from "lucide-react";
import { useEffect, useState } from "react";

import type { LessonTocItem } from "@/data/lessons/types";
import { cn } from "@/lib/utils";

export function LessonToc({ items }: { items: LessonTocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: [0, 0.25] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block" aria-label="On this page">
      <div className="sticky top-24">
        <div className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
          <List className="size-3.5 text-primary" aria-hidden="true" />
          Contents
        </div>
        <nav className="mt-4 border-l border-border">
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors",
                      isActive
                        ? "border-primary font-medium text-primary"
                        : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
