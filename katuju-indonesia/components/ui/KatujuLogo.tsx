import { cn } from "@/lib/utils";

interface KatujuLogoProps {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function KatujuLogo({
  tone = "dark",
  compact = false,
  className,
}: KatujuLogoProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/* Emblem geometris terinspirasi siluet mahkota / atap gonjong Minang */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="11"
          fill={isLight ? "#D4AF6A" : "#4A3410"}
        />
        <path
          d="M7 22.5C11 21 13.4 16.2 14.5 11.5C16.2 15.8 17.5 17.5 18 17.5C18.5 17.5 19.8 15.8 21.5 11.5C22.6 16.2 25 21 29 22.5L26.8 25H9.2L7 22.5Z"
          fill={isLight ? "#4A3410" : "#D4AF6A"}
        />
        <circle cx="18" cy="11" r="1.8" fill={isLight ? "#9A2B1D" : "#FFFFFF"} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.08rem] font-bold tracking-[-0.02em]",
            isLight ? "text-white" : "text-gold-900"
          )}
        >
          KATUJU
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em]",
              isLight ? "text-gold-400" : "text-gold-600"
            )}
          >
            Indonesia
          </span>
        )}
      </span>
    </span>
  );
}
