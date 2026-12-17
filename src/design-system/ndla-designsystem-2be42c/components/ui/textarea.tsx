import * as React from "react";

import { cn } from "@/design-system/ndla-designsystem-2be42c/lib/utils";

export interface TextareaProps extends React.ComponentPropsWithoutRef<"textarea"> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, onChange, value, defaultValue, ...props }, ref) => {
    const elementRef = React.useRef<HTMLTextAreaElement | null>(null);
    const resize = React.useCallback(() => {
      const element = elementRef.current;
      if (!element) return;
      element.style.height = "auto";
      const style = getComputedStyle(element);
      const border = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      element.style.height = `${element.scrollHeight + (border || 0)}px`;
    }, []);
    React.useEffect(() => {
      resize();
    }, [resize, value, defaultValue]);
    React.useEffect(() => {
      const element = elementRef.current;
      if (!element || typeof ResizeObserver === "undefined") return;
      let width = element.clientWidth;
      const observer = new ResizeObserver(() => {
        if (element.clientWidth === width) return;
        width = element.clientWidth;
        resize();
      });
      observer.observe(element);
      return () => observer.disconnect();
    }, [resize]);
    return (
      <textarea
        className={cn(
          "flex resize-none overflow-hidden min-h-28 w-full rounded-md border border-input bg-card px-3 py-2 text-base text-foreground transition-colors placeholder:text-muted-foreground hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={(element) => {
          elementRef.current = element;
          if (typeof ref === "function") ref(element);
          else if (ref) ref.current = element;
        }}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => {
          resize();
          onChange?.(event);
        }}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
