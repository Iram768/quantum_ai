import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { Section, SectionHeading } from "./Section";

/** Shared layout for pages whose content is still being written. */
export function PlaceholderPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main>
      <Section className="min-h-[60vh]">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title}>
          {description}
        </SectionHeading>
        {children && <div className="mt-12">{children}</div>}
        <div className="paper mt-12 flex max-w-2xl items-start gap-4 border-l-4 border-l-aqua p-6">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
              In preparation
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This page is being written and will be added to Quantum Chemistry Notes soon.
            </p>
          </div>
        </div>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to the homepage
        </Link>
      </Section>
    </main>
  );
}
