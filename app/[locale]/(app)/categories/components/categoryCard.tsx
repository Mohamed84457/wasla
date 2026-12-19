import { resolveImage } from "@/app/utils/resolveImage";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

interface ICategoryCard {
  title: string;
  image?: string;
  /** Category value, sent to /services as the `Category` query param. */
  href?: string;
  /** Set on above-the-fold cards so their image loads eagerly. */
  priority?: boolean;
  className?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";



/** Shown when a category has no image: the title's first letter on the tile. */
function ImageFallback({ title }: { title: string }) {
  // Array.from keeps emoji / surrogate pairs intact; works for Arabic too.
  const initial = Array.from(title.trim())[0] ?? "?";

  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 grid select-none place-items-center text-3xl font-bold uppercase text-primary/40"
    >
      {initial}
    </span>
  );
}

export default function CategoryCard({
  title,
  image,
  href,
  priority = false,
  className = "",
}: ICategoryCard) {
  const imageSrc = resolveImage(image,"/placeholder/category.png");

  return (
    // No aria-label on purpose: the visible title is the accessible name,
    // so screen readers announce it in the page language (incl. Arabic).
    <Link
      href={{
        pathname: "/services",
        query: href ? { Category: href } : {},
      }}
      className={`
        group relative flex flex-col items-center gap-4
        rounded-2xl border border-border bg-card p-4
        shadow-sm
        transition-all duration-200 ease-out
        hover:border-primary/40 hover:shadow-lg
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
        focus-visible:ring-offset-2 focus-visible:ring-offset-background
        motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]
        md:flex-row md:gap-5
        ${className}
      `}
    >
      {/* Image tile: tinted surface so transparent PNGs/logos stay legible */}
      <div
        className="
          relative aspect-[4/3] w-full max-w-44 shrink-0
          overflow-hidden rounded-xl
          bg-primary/5 ring-1 ring-inset ring-border/60
          md:w-32 md:max-w-none
        "
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 768px) 128px, 176px"
            className="
              object-contain p-3
              transition-transform duration-300 ease-out
              motion-safe:group-hover:scale-105
              motion-safe:group-focus-visible:scale-105
            "
          />
        ) : (
          <ImageFallback title={title} />
        )}
      </div>

      {/* Title + affordance */}
      <div className="flex w-full min-w-0 flex-1 items-center justify-center gap-2 md:justify-between">
        <h3
          title={title}
          className="
            line-clamp-2 text-balance break-words
            text-center text-base font-semibold capitalize leading-snug
            text-primary-text
            transition-colors duration-200
            group-hover:text-primary group-focus-visible:text-primary
            md:text-start
          "
        >
          {title}
        </h3>

        {/* Arrow badge (md+). Chevron flips for RTL and nudges toward the reading direction. */}
        <span
          aria-hidden="true"
          className="
            hidden size-8 shrink-0 place-items-center rounded-full
            bg-primary/10 text-primary
            transition-colors duration-200
            group-hover:bg-primary group-hover:text-white
            group-focus-visible:bg-primary group-focus-visible:text-white
            md:grid
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="
              size-4 transition-transform duration-200
              motion-safe:group-hover:translate-x-0.5
              motion-safe:rtl:group-hover:-translate-x-0.5
              rtl:rotate-180
            "
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}