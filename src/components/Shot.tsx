import { screens, type ScreenName } from "@/content/screens";

// A real Hiilsan screenshot as AVIF with a WebP fallback, sized so the page
// never jumps while it loads. Everything below the fold loads lazily.
export function Shot({
  name,
  alt,
  sizes,
  eager = false,
  className,
}: {
  name: ScreenName;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const s = screens[name];
  const set = (ext: string) => s.widths.map((w) => `/screens/${name}-${w}.${ext} ${w}w`).join(", ");
  const largest = s.widths[s.widths.length - 1];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/screens/${name}-${largest}.webp`}
        alt={alt}
        width={s.w}
        height={s.h}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}
