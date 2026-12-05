import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, align = "left", as: Tag = "h2", action, className }: Props) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <Tag className="text-balance text-3xl font-semibold leading-tight md:text-[2.4rem]">{title}</Tag>
        {text && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
