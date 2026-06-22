import { cn } from "@/lib/utils";

type IconProps = { className?: string };

/**
 * Pixel-style icons (green on dark). Placeholders for Capabilities cards,
 * referencing the pixel visual language of the inspiration design.
 * Each icon renders on an 84x84 grid of 12px pixels.
 */

export const PixelWave = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 84 84"
    className={cn("text-[#C9FF6E]", className)}
    fill="currentColor"
    aria-hidden
  >
    <rect x="0" y="12" width="12" height="60" />
    <rect x="12" y="12" width="12" height="12" />
    <rect x="24" y="24" width="12" height="12" />
    <rect x="36" y="36" width="12" height="12" />
    <rect x="48" y="24" width="12" height="12" />
    <rect x="60" y="12" width="12" height="12" />
    <rect x="72" y="12" width="12" height="60" />
  </svg>
);

export const PixelPlus = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 84 84"
    className={cn("text-[#C9FF6E]", className)}
    fill="currentColor"
    aria-hidden
  >
    <rect x="30" y="0" width="24" height="24" />
    <rect x="30" y="60" width="24" height="24" />
    <rect x="0" y="30" width="24" height="24" />
    <rect x="60" y="30" width="24" height="24" />
    <rect x="30" y="30" width="24" height="24" />
  </svg>
);

export const PixelArrow = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 84 84"
    className={cn("text-[#C9FF6E]", className)}
    fill="currentColor"
    aria-hidden
  >
    <rect x="0" y="72" width="12" height="12" />
    <rect x="12" y="60" width="12" height="12" />
    <rect x="24" y="48" width="12" height="12" />
    <rect x="36" y="36" width="12" height="12" />
    <rect x="48" y="24" width="12" height="12" />
    <rect x="60" y="12" width="12" height="12" />
    <rect x="36" y="0" width="12" height="12" />
    <rect x="48" y="0" width="12" height="12" />
    <rect x="60" y="0" width="12" height="12" />
    <rect x="72" y="0" width="12" height="12" />
    <rect x="72" y="12" width="12" height="12" />
    <rect x="72" y="24" width="12" height="12" />
    <rect x="72" y="36" width="12" height="12" />
  </svg>
);
