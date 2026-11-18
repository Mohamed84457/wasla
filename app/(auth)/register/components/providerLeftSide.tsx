
import Link from "next/link";
import {
  BriefcaseBusiness,
  Check,
  MapPin,
  MessageCircle,
} from "lucide-react";

const ProviderLeftSide = () => {
  return (
    <div className="relative hidden overflow-hidden bg-gradient-to-br from-teal-600 via-teal-600 to-sky-600 p-6 text-white md:col-span-5 md:flex md:flex-col md:justify-between lg:p-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col gap-7">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 shadow-sm">
            <BriefcaseBusiness size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Wasla
            </h1>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-white/85">
              Service Provider Portal
            </p>
          </div>
        </div>

        {/* Badge */}
        <div className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/15 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-yellow-300" />
          <span className="text-xs font-semibold text-white/95">
            Grow Your Local Business in Egypt
          </span>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight lg:text-4xl">
            Get direct job requests from customers near you.
          </h2>

          <p className="text-sm leading-6 text-white/90 lg:text-base">
            Showcase your skills, set your own prices, connect directly
            with customers, and build your professional reputation with
            Wasla.
          </p>
        </div>

        {/* Benefits card */}
        <div className="rounded-xl border border-white/20 bg-white/10 p-4 shadow-sm backdrop-blur-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <span>🏆</span>
            Why Professionals Choose Wasla
          </h3>

          <div className="flex flex-col gap-2.5 text-xs leading-5 text-white/90 sm:text-sm">
            <div className="flex items-start gap-2">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-cyan-100"
              />
              <span>
                Get discovered by customers in your service area.
              </span>
            </div>

            <div className="flex items-start gap-2">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-cyan-100"
              />
              <span>
                Set your service prices and negotiate directly with clients.
              </span>
            </div>

            <div className="flex items-start gap-2">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-cyan-100"
              />
              <span>
                Build trust through your professional profile and experience.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
        <p className="text-xs text-white/90">
          Hiring services instead?
        </p>

        <Link
          href="/register"
          className="shrink-0 text-xs font-bold text-white underline underline-offset-4 transition hover:text-cyan-100"
        >
          Switch to Customer
        </Link>
      </div>
    </div>
  );
};

export default ProviderLeftSide;
