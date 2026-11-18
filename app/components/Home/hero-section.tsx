import Link from "next/link";
import {
  ArrowRight,
  House,
  Wrench,
  PaintRoller,
  Zap,
  Droplets,
  Hammer,
} from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-[#f0f9ff] via-white to-[#eff6ff]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 lg:px-8 lg:py-24">
        {/* Content */}
        <div className="z-10">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0784cc]">
            Your Home, Our Priority
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            Find the Right
            <span className="block">Professional for</span>
            Your <span className="text-[#0784cc]">Home Services</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#64748b]">
            Discover professional services, connect with skilled service
            providers, and get the help you need for your home. Simple,
            convenient, and reliable.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl bg-[#0784cc] px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Get Started
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl border-2 border-[#0784cc] bg-white px-8 py-4 font-semibold text-[#0784cc] transition hover:bg-blue-50"
            >
              Join Us
            </Link>
          </div>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-[#0784cc] hover:gap-3"
          >
            Learn more about us
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Illustration */}
        <div className="relative mx-auto flex h-[400px] w-full max-w-lg items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-blue-100 blur-3xl" />

          <div className="relative flex h-72 w-72 items-center justify-center rounded-[3rem] border border-white bg-white shadow-2xl shadow-blue-100 sm:h-80 sm:w-80">
            {/* <House
              size={210}
              strokeWidth={1.3}
              className="text-[#0784cc]"
            /> */}
            <Image
              src="/logo.png"
              alt="Your application logo"
              width={320}
              height={320}
              priority
              className="h-64 w-64 object-contain sm:h-72 sm:w-72"
            />

            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#0784cc] px-5 py-4 text-white shadow-xl">
              <Wrench size={25} />
              <Hammer size={25} />
              <PaintRoller size={25} />
            </div>
          </div>

          {/* Floating icons */}
          <div className="absolute left-0 top-12 rounded-2xl bg-white p-4 text-[#0784cc] shadow-lg">
            <Wrench size={30} />
          </div>

          <div className="absolute right-2 top-8 rounded-2xl bg-[#14b8a6] p-4 text-white shadow-lg">
            <PaintRoller size={30} />
          </div>

          <div className="absolute right-0 top-52 rounded-2xl bg-amber-400 p-4 text-white shadow-lg">
            <Zap size={30} />
          </div>

          <div className="absolute bottom-8 left-5 rounded-2xl bg-purple-500 p-4 text-white shadow-lg">
            <Droplets size={30} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
