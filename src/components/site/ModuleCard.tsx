import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

import { ModuleArt } from "@/components/illustrations/ModuleArt";
import type { StudyModule } from "@/data/modules";
import { cn } from "@/lib/utils";

/** A clickable module card: the whole card opens the module, the topics list expands in place. */
export function ModuleCard({ module }: { module: StudyModule }) {
  const [open, setOpen] = useState(false);
  const panelId = `module-${module.id}-topics`;

  return (
    <article className="paper paper-hover group relative flex flex-col overflow-hidden">
      <div className="h-40 border-b bg-surface p-3">
        <ModuleArt id={module.id} label={module.visual} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
          <span className="text-primary">Module {module.id}</span>
          <span className="text-muted-foreground">{module.lessons} lessons</span>
        </div>
        <h3 className="mt-3 text-xl leading-snug">{module.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{module.description}</p>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="relative z-10 mt-5 flex items-center gap-1.5 self-start rounded-sm text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          Topics covered
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
        {open && (
          <ul id={panelId} className="mt-3 space-y-1.5 border-l-2 border-aqua/60 pl-4 text-sm text-muted-foreground">
            {module.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          <Link
            to="/modules/$moduleId"
            params={{ moduleId: module.slug }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            Explore Module
            <span className="sr-only">
              {" "}
              {module.id}: {module.title}
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
