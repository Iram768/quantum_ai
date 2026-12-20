import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A full-width page section with the site's standard spacing. */
export function Section({
  id,
  tone = "plain",
  children,
  className,
}: {
  id?: string;
  tone?: "plain" | "soft";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 py-20 md:py-28", tone === "soft" && "border-y bg-surface", className)}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-primary">
      <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading className="mt-4 text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
        {title}
      </Heading>
      {children && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</p>
      )}
    </div>
  );
}
