import { Check, Wrench } from "lucide-react";

const CustomerLeftSide = () => {
  return (
    <div className="relative hidden overflow-hidden bg-primary-color p-8 text-surface md:col-span-5 md:flex md:flex-col md:justify-between lg:p-10">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <Wrench size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">Wasla</h1>
            <p className="text-sm text-white/70">Join as a customer</p>
          </div>
        </div>

        {/* Trust badge */}
        <div className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
          <Check size={15} className="text-emerald-300" />
          <span className="text-xs font-medium text-white/90">
            Free for customers · No hidden fees
          </span>
        </div>

        {/* Main content */}
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
            Find trusted Egyptian technicians,
            <span className="text-cyan-200"> without the hassle.</span>
          </h2>

          <p className="max-w-md text-sm leading-7 text-white/75 lg:text-base">
            Describe what you need, receive competitive quotes from nearby
            specialists, compare reviews, and communicate securely. Get the
            right professional for your next job with Wasla.
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Check size={19} className="text-cyan-200" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                Negotiate with confidence
              </h3>
              <p className="mt-1 text-xs leading-5 text-white/65">
                Discuss prices with professionals before work begins.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Check size={19} className="text-cyan-200" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                Find professionals nearby
              </h3>
              <p className="mt-1 text-xs leading-5 text-white/65">
                Discover services based on your location.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Check size={19} className="text-cyan-200" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Verified professionals</h3>
              <p className="mt-1 text-xs leading-5 text-white/65">
                Find professionals whose identity has been verified.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 border-t border-white/15 pt-5">
        <p className="text-xs text-white/60">
          Your needs. Trusted hands. Connected with Wasla.
        </p>
      </div>
    </div>
  );
};
export default CustomerLeftSide;
