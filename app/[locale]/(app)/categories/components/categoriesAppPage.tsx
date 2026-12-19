"use client";

import { useSearchParams } from "next/navigation";
import { getCategoryQueries } from "../utils/extractCategories";
import CategoryCard from "./categoryCard";
import { MoreHorizontalIcon, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import CategoryFooter from "./categoryFooter";
import categoryService from "@/app/services/category.service";
import { VistorCategory } from "@/app/types/category";

export default function CategoriesAppPage() {
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();

  // categories
  const [categories, setCategories] = useState<VistorCategory[] | null>(null);

  // select all queries
  const queries = getCategoryQueries(searchParams);

  // search
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(
    null,
  );

  // handle add query search under timeout
  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    const params = new URLSearchParams(searchParams.toString());

    if (searchTimeout) clearTimeout(searchTimeout);

    const search = setTimeout(() => {
      params.set("q", q);
      router.push(`${pathName}?${params}`);
    }, 1500);

    setSearchTimeout(search);
  };

  useEffect(() => {
    async function getCategories() {
      try {
        const { data } = await categoryService.getAllCategories();
        const sortedCategories = data.sort(
          (a, b) => a.sortOrder - b.sortOrder,
        );
        console.log(data);
        setCategories(sortedCategories);
      } catch (error) {}
    }

    getCategories();
  }, [searchParams]);

  return (
    <main className="min-h-screen bg-background pb-16">
      {/* Hero Section */}
      <header className="relative mx-4 mt-6 mb-10 overflow-hidden rounded-3xl border border-primary-color/10 bg-gradient-to-br from-primary-color/15 via-primary-color/5 to-background shadow-sm">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary-color/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-secondary-color/10 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:grid-cols-7 sm:p-10 lg:p-14">
          {/* Content */}
          <div className="z-10 flex flex-col justify-center gap-5 sm:col-span-4">
            

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-primary-color sm:text-5xl lg:text-6xl">
                Our Services
                <span className="block text-primary-text">
                  All in One Place.
                </span>
              </h1>

              <p className="max-w-lg text-base leading-8 tracking-wide text-secondary-text sm:text-lg">
                Explore a wide range of professional services designed to
                make your life easier. Find exactly what you need with just
                a few clicks.
              </p>
            </div>

            {/* Search */}
            <div className="mt-2 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-primary-color/20 bg-background/90 p-2 shadow-md transition-all duration-300 focus-within:border-primary-color focus-within:ring-4 focus-within:ring-primary-color/10">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-color/10 text-primary-color">
                <Search size={21} />
              </div>

              <input
                onChange={(e) => onChangeSearch(e)}
                type="text"
                placeholder="Search for a service..."
                className="h-11 w-full bg-transparent text-primary-text outline-none placeholder:text-secondary-text/70"
              />
            </div>

            <p className="text-sm text-secondary-text">
              Find the right professional for your needs.
            </p>
          </div>

          {/* Illustration */}
          <div className="relative flex items-center justify-center sm:col-span-3">
            <div className="absolute h-56 w-56 rounded-full bg-primary-color/10 blur-2xl sm:h-72 sm:w-72" />

            <img
              src="/app/24_7-Customer-Support.png"
              alt="24/7 customer support"
              className="  relative z-10 h-52 w-full object-contain drop-shadow-xl sm:h-64 lg:h-80"
            />

           
          </div>
        </div>
      </header>

      {/* Categories Section */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="text-center sm:text-start">
            <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-primary-color">
              Explore our platform
            </span>

            <h2 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
              All Categories
            </h2>

            <p className="mt-2 text-sm text-secondary-text sm:text-base">
              Browse categories and discover services that suit you.
            </p>
          </div>

          {categories && (
            <span className="rounded-full border border-primary-color/20 bg-primary-color/5 px-4 py-2 text-sm font-semibold text-primary-color">
              {categories.length} Categories
            </span>
          )}
        </div>

        {/* Categories Grid */}
        {categories ? (
          categories.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 ">
              {categories.map((c) => (
                <CategoryCard
                  key={c.id}
                  title={c.name}
                  href={c.id}
                  image={`${c.imageUrl ? c.imageUrl : ""}`}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-color/10 text-primary-color">
                <Search size={28} />
              </div>

              <h3 className="text-lg font-bold text-primary-text">
                No categories available
              </h3>

              <p className="mt-2 max-w-sm text-sm text-secondary-text">
                There are currently no categories to display. Please check
                back later.
              </p>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="flex h-32 animate-pulse items-center gap-4 rounded-2xl border border-border bg-card p-4"
              >
                <div className="h-20 w-20 shrink-0 rounded-xl bg-primary-color/10" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-3/4 rounded-full bg-primary-color/10" />
                  <div className="h-3 w-1/2 rounded-full bg-primary-color/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* More */}
        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-secondary-text shadow-sm transition-colors hover:border-primary-color/30 hover:text-primary-color">
            <span>Explore more</span>
            <MoreHorizontalIcon size={20} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="mx-auto mt-16 w-full max-w-2xl px-4">
        <CategoryFooter />
      </div>
    </main>
  );
}
