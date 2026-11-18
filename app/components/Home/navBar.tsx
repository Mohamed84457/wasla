"use client";
// store
import { useAppSelector } from "@/app/hooks/redux";

import Link from "next/link";
import { House, Wrench } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Application Logo"
            width={45}
            height={45}
            className="h-11 w-11 object-contain"
          />

          <span className="text-2xl font-bold text-[#0784cc]">Wasla</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          <Link
            href="/"
            className="border-b-2 border-[#0784cc] pb-1 font-semibold text-[#0784cc]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="font-medium text-gray-700 transition hover:text-[#0784cc]"
          >
            About
          </Link>

          <Link
            href="/#services"
            className="font-medium text-gray-700 transition hover:text-[#0784cc]"
          >
            Services
          </Link>
        </nav>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-[#0784cc] px-5 py-2.5 font-semibold text-[#0784cc] transition hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-[#0784cc] px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
