import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3;

const sizes: Record<Level, string> = {
  1: "text-4xl leading-[1.05] sm:text-5xl lg:text-6xl",
  2: "text-3xl leading-tight sm:text-4xl",
  3: "text-xl leading-snug sm:text-2xl",
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  level = 2,
  align = "left",
  tone = "dark",
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  level?: Level;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  const Tag = (`h${level}` as const) satisfies "h1" | "h2" | "h3";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow mb-5 flex items-center gap-3",
            tone === "light" ? "text-brass-300" : "text-brass-600",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-8 shrink-0",
              tone === "light" ? "bg-brass-400/70" : "bg-brass-600/50",
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "font-display tracking-tight",
          sizes[level],
          tone === "light" ? "text-paper-50" : "text-ink-900",
        )}
      >
        {title}
      </Tag>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-paper-200" : "text-ink-600",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
