import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { themeDefinitions } from "@/data/themes";
import { useTheme } from "@/components/site/ThemeProvider";
import { cn } from "@/lib/utils";

/** A compact disclosure keeps all four personalities available without a permanent row of choices. */
export function ThemeSelector({ className, collapsed = false }: { className?: string; collapsed?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  // The header hides this control on scroll; its panel must not stay behind without it.
  useEffect(() => { if (collapsed) setOpen(false); }, [collapsed]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = themeDefinitions.find((item) => item.id === theme) ?? themeDefinitions[0];

  const onKey = (event: KeyboardEvent, index: number) => {
    const count = themeDefinitions.length;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % count;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    const target = themeDefinitions[next];
    if (target) setTheme(target.id);
    refs.current[next]?.focus();
  };

  return (
    <div className={cn("theme-selector flex items-center", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            type="button"
            aria-label={`Explore Different Styles, current style: ${current.label}`}
            className="theme-trigger group h-11 min-h-11 gap-2.5 rounded-none px-2.5 py-0 font-normal text-foreground hover:bg-transparent hover:text-foreground"
          >
            <span className="eyebrow whitespace-nowrap text-[10px] leading-none text-muted-foreground">Explore Different Styles</span>
            <span aria-hidden="true" className="whitespace-nowrap font-serif text-sm italic leading-none">{current.label}</span>
            <ChevronDown aria-hidden="true" className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={8} className="theme-options w-64 rounded-none border-foreground/15 bg-background p-2 text-foreground shadow-none">
          <p className="eyebrow px-3 pb-2 pt-3 text-[10px] text-muted-foreground">Choose a personality</p>
          <div role="radiogroup" aria-label="Website personalities" className="grid">
            {themeDefinitions.map((item, index) => {
              const active = item.id === theme;
              return (
                <button
                  key={item.id}
                  ref={(element) => { refs.current[index] = element; }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={item.label}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTheme(item.id)}
                  onKeyDown={(event) => onKey(event, index)}
                  className="group flex min-h-11 w-full items-center gap-3 rounded-none px-3 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      `theme-swatch theme-swatch-${item.id} !h-3 !w-3 transition-shadow duration-200`,
                      active
                        ? "ring-1 ring-foreground ring-offset-2 ring-offset-background"
                        : "group-hover:ring-1 group-hover:ring-muted-foreground group-hover:ring-offset-2 group-hover:ring-offset-background",
                    )}
                  />
                  <span className={active ? "font-medium text-foreground" : "text-muted-foreground"}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
      <span aria-live="polite" className="sr-only">Current style: {current.label}</span>
    </div>
  );
}
