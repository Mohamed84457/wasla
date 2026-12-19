
import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: number;
  className?: string;
}

export default function RatingStars({
  rating,
  maxStars = 5,
  size = 18,
  className = "",
}: RatingStarsProps) {
  const safeRating = Math.max(
    0,
    Math.min(maxStars, Number.isFinite(rating) ? rating : 0)
  );

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      role="img"
      aria-label={`${safeRating} out of ${maxStars} stars`}
    >
      {Array.from({ length: maxStars }, (_, index) => {
        const fillPercentage = Math.max(
          0,
          Math.min(1, safeRating - index)
        ) * 100;

        return (
          <span
            key={index}
            className="relative inline-flex shrink-0"
            aria-hidden="true"
          >
            {/* Empty star */}
            <Star
              size={size}
              className="text-gray-300"
              fill="none"
            />

            {/* Filled star (supports partial filling) */}
            <span
              className="absolute left-0 top-0 overflow-hidden"
              style={{ width: `${fillPercentage}%` }}
            >
              <Star
                size={size}
                className="text-amber-400"
                fill="currentColor"
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}
