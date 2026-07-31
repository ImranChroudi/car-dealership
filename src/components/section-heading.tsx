import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  display = "heading",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  display?: "heading" | "display";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal>
        <div className={cn("flex items-center gap-4", align === "center" && "justify-center")}>
          <span className="h-px w-10 bg-gold/70" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
          {align === "center" && <span className="h-px w-10 bg-gold/70" aria-hidden />}
        </div>
      </Reveal>
      <h2
        className={cn(
          "max-w-4xl text-balance",
          display === "display"
            ? "font-display text-6xl uppercase leading-[0.9] tracking-wide text-white md:text-8xl"
            : "font-heading text-3xl font-semibold text-white md:text-5xl md:leading-[1.05]",
          titleClassName
        )}
      >
        <SplitText text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className={cn("max-w-2xl text-base leading-relaxed text-white/55", align === "center" && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
