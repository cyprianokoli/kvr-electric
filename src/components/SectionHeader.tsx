import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  number: string;
  title: string;
  className?: string;
  titleClassName?: string;
};

export function SectionHeader({
  number,
  title,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center gap-4 md:mb-12", className)}>
      <span className="font-display text-headline-sm text-copper">{number}</span>
      <h2
        className={cn(
          "font-display text-headline-md uppercase tracking-tight",
          titleClassName
        )}
      >
        {title}
      </h2>
    </div>
  );
}
