import { useNavigate } from "@tanstack/react-router";
import { BookOpen, FileText, Hash } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FEATURED_LESSON, MODULES } from "@/data/modules";

/** Search over lesson titles, modules and the topics each module covers. */
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();

  const openModule = (moduleSlug: string) => {
    onOpenChange(false);
    void navigate({ to: "/modules/$moduleId", params: { moduleId: moduleSlug } });
  };
  const openLesson = () => {
    onOpenChange(false);
    void navigate({ to: "/modules/mathematical-foundations/functions" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[20%] translate-y-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search lessons</DialogTitle>
        <DialogDescription className="sr-only">
          Find a lesson, module or topic by typing part of its title.
        </DialogDescription>
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.68rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-muted-foreground">
          <CommandInput placeholder="Search lessons, modules and topics…" className="h-12 pr-8" />
          <CommandList className="max-h-[22rem]">
            <CommandEmpty>No lessons or topics match that search.</CommandEmpty>
            <CommandGroup heading="Lessons">
              <CommandItem
                value={`lesson ${FEATURED_LESSON.title}`}
                keywords={["function", "module 01", "mathematics"]}
                onSelect={openLesson}
                className="gap-3 py-2.5"
              >
                <FileText className="size-4 text-primary" />
                <span className="min-w-0 flex-1 truncate">{FEATURED_LESSON.title}</span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  Module {FEATURED_LESSON.moduleId} · Lesson {FEATURED_LESSON.number}
                </span>
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Modules">
              {MODULES.map((module) => (
                <CommandItem
                  key={module.id}
                  value={`module ${module.id} ${module.title}`}
                  onSelect={() => openModule(module.slug)}
                  className="gap-3 py-2.5"
                >
                  <BookOpen className="size-4 text-primary" />
                  <span className="min-w-0 flex-1 truncate">{module.title}</span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    Module {module.id}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Topics">
              {MODULES.flatMap((module) =>
                module.topics.map((topic) => (
                  <CommandItem
                    key={`${module.id}-${topic}`}
                    value={`topic ${module.id} ${topic}`}
                    onSelect={() => openModule(module.slug)}
                    className="gap-3 py-2.5"
                  >
                    <Hash className="size-4 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{topic}</span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      Module {module.id}
                    </span>
                  </CommandItem>
                )),
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
