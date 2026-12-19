
import { UserCheckIcon, ShieldCheck, Sparkles } from "lucide-react";

export default function CategoryFooter() {
  return (
    <div className="
      group relative flex w-full items-center justify-between
      gap-5 overflow-hidden rounded-2xl
      border border-primary-color/15
      bg-gradient-to-r from-primary-color/10 via-primary-color/5 to-background
      p-5 shadow-sm transition-all duration-300
      hover:shadow-md hover:border-primary-color/30
      sm:p-6
    ">
      {/* Decorative Background */}
      <div className="
        pointer-events-none absolute -right-10 -top-10
        h-32 w-32 rounded-full bg-primary-color/10 blur-2xl
      " />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-primary-color" />

          <span className="
            text-xs font-semibold uppercase
            tracking-[0.15em] text-primary-color
          ">
            Our Commitment
          </span>
        </div>

        <h3 className="
          text-lg font-bold capitalize tracking-wide
          text-primary-text sm:text-xl
        ">
          Reliable Services
        </h3>

        <p className="
          max-w-xs text-sm leading-relaxed
          text-secondary-text sm:text-base
        ">
          Your satisfaction is our command.
        </p>

        <div className="mt-1 flex items-center gap-2 text-xs font-medium text-primary-color">
          <ShieldCheck size={15} />
          <span>Trusted professionals, quality service</span>
        </div>
      </div>

      {/* Icon */}
      <div className="
        relative z-10 flex h-16 w-16 shrink-0
        items-center justify-center rounded-2xl
        bg-primary-color text-white shadow-lg
        transition-transform duration-300
        group-hover:scale-110 group-hover:rotate-3
        sm:h-20 sm:w-20
      ">
        <UserCheckIcon
          size={36}
          strokeWidth={1.7}
          className="sm:h-10 sm:w-10"
        />
      </div>
    </div>
  );
}
