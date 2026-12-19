import RatingStars from "@/app/components/Ui/Home/reviewStars";
import { ReviewType } from "@/app/types/review";
import { formateDate } from "@/app/utils/formatDate";
import { resolveImage } from "@/app/utils/resolveImage";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "@/i18n/navigation";
import { CalendarDays, UserRound } from "lucide-react";

interface ICommentCard {
  comment: ReviewType;
}

export default function CommentCard({ comment }: ICommentCard) {
  const formattedDate = formateDate(comment.createdAt);
  const rating = Number(comment.rating) || 0;
  const reviewText = comment.comment?.trim();

  return (
    <article className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
      {/* Customer information */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="size-11 border border-primary/10">
            <AvatarImage
              src={resolveImage(comment.citizenProfileImageUrl,"/placeholder/user.png")}
              alt="Profile"
            />
            <AvatarFallback className="bg-primary/10 text-primary">
              <UserRound size={20} />
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 space-y-1">
            <Link
              href={`/feed/account/${comment.citizenId}`}
              className="font-semibold text-primary hover:underline"
            >
              {comment.citizenFullName}
            </Link>

            <p className="flex items-center gap-1.5 text-xs text-secondary-text">
              <CalendarDays size={14} />
              {formattedDate}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <RatingStars rating={rating} maxStars={5} size={17} />
        </div>
      </div>

      {/* Review content */}
      <div className="mt-4 border-t border-border pt-3">
        {reviewText ? (
          <p className="text-sm leading-7 text-secondary-text break-words">
            {reviewText}
          </p>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            No written feedback provided.
          </p>
        )}
      </div>
    </article>
  );
}
