import { cn } from "@/lib/utils";
import { formatBand } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "size-9 text-sm",
  md: "size-14 text-lg",
  lg: "size-20 text-2xl",
} as const;

export function BandBadge({
  band,
  size = "md",
  className,
}: {
  band: number | null | undefined;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full border-2 border-primary/20 bg-primary/5 font-semibold text-primary",
        SIZE_CLASSES[size],
        className
      )}
    >
      {formatBand(band)}
    </div>
  );
}
