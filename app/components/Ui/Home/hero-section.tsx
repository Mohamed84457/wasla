"use client";
import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  House,
  Wrench,
  PaintRoller,
  Zap,
  Droplets,
  Hammer,
  Newspaper,
  Sparkles,
} from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
// store
import { useAppSelector } from "@/app/hooks/redux";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";

const HeroSection = () => {
  const t = useTranslations("HomePage.hero-section");
  // store

  const { user, isInitialized, isInitializing, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  const authPending = !isInitialized || isInitializing || isLoading;
  return (
    <section className="overflow-hidden bg-gradient-to-br from-accent via-surface to-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 lg:px-8 lg:py-24">
        {/* Content */}
        <div className="z-10">
          <span className="inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold text-primary-color">
            {t("badge")}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-primary-text sm:text-5xl lg:text-6xl">
            {t("titlePart1")} <span className="block">{t("titlePart2")}</span>
            {t("titlePart3")}{" "}
            <span className="text-primary-color">{t("titleHighlight")}</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-secondary-text">
            {t("description")}
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            {authPending ? (
              <div className="flex gap-4">
                <Skeleton className="h-14 w-44 rounded-xl" />
                <Skeleton className="h-14 w-36 rounded-xl" />
              </div>
            ) : !user ? (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-2 rounded-xl bg-primary-color px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary-color/20 transition hover:-translate-y-1 hover:bg-primary-hover"
                >
                  {t("getStarted")}
                  <ArrowRight size={19} />
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-2 rounded-xl border-2 border-primary-color bg-surface px-8 py-4 font-semibold text-primary-color transition hover:bg-accent"
                >
                  {t("joinUs")}
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/feed"
                  className="flex items-center gap-2 rounded-xl bg-primary-color px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary-color/20 transition hover:-translate-y-1 hover:bg-primary-hover"
                >
                  {t("exploreFeed")}
                  <Newspaper size={19} />
                </Link>
                <Link
                  href="/ai-chat"
                  className="flex items-center gap-2 rounded-xl bg-primary-color px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary-color/20 transition hover:-translate-y-1 hover:bg-primary-hover"
                >
                  {t("askAi")}
                  <Sparkles size={19} />
                </Link>
              </>
            )}
          </div>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-primary-color hover:gap-3"
          >
            {t("learnMore")}
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Illustration */}
        <div className="relative mx-auto flex h-[400px] w-full max-w-lg items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-accent blur-3xl" />

          <div className="relative flex h-72 w-72 items-center justify-center rounded-[3rem] border border-border bg-surface shadow-2xl shadow-primary-color/15 sm:h-80 sm:w-80">
            {/* <House
              size={210}
              strokeWidth={1.3}
              className="text-primary-color"
            /> */}
            <Image
              src="/waslalogo.png"
              alt="Your application logo"
              width={320}
              height={320}
              priority
              className="h-64 w-64 object-contain sm:h-72 sm:w-72"
            />

            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-primary-color px-5 py-4 text-primary-foreground shadow-xl">
              <Wrench size={25} />
              <Hammer size={25} />
              <PaintRoller size={25} />
            </div>
          </div>

          {/* Floating icons */}
          <div className="absolute left-0 top-12 rounded-2xl bg-surface p-4 text-primary-color shadow-lg">
            <Wrench size={30} />
          </div>

          <div className="absolute right-2 top-8 rounded-2xl bg-secondary-color p-4 text-primary-foreground shadow-lg">
            <PaintRoller size={30} />
          </div>

          <div className="absolute right-0 top-52 rounded-2xl bg-accent-color p-4 text-primary-foreground shadow-lg">
            <Zap size={30} />
          </div>

          <div className="absolute bottom-8 left-5 rounded-2xl bg-chart-4 p-4 text-primary-foreground shadow-lg">
            <Droplets size={30} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
