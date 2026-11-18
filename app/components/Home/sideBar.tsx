"use client";

import Link from "next/link";
import {
  House,
  Info,
  Users,
  Code2,
  LogIn,
  UserPlus,
  Sparkles,
} from "lucide-react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about#who-we-are", icon: Info },
  { label: "Our Team", href: "/about#our-team", icon: Users },
  {
    label: "Our Developer",
    href: "/about#featured-developer",
    icon: Code2,
  },
];

const AboutSidebar = () => {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      {/* Desktop Sidebar */}
      <aside className="group fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
        <div className="flex w-18 flex-col gap-2 overflow-hidden rounded-2xl border border-gray-100 bg-white/95 p-2 shadow-xl shadow-blue-100/50 backdrop-blur-md transition-[width] duration-300 ease-in-out group-hover:w-44">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === "/about" && item.href.includes("#who-we-are");

            return (
              <Link
                key={item.label}
                href={item.href}
                title={item.label}
                className={`flex items-center gap-3    rounded-xl p-4 transition-colors ${
                  isActive
                    ? "bg-[#0784cc] text-white"
                    : "text-gray-500 hover:bg-blue-50 hover:text-[#0784cc]"
                }`}
              >
                <Icon size={21} className="shrink-0" />

                <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {item.label}
                </span>
              </Link>
            );
          })}

          <div className="my-1 border-t border-gray-100" />

          <Link
            href="/login"
            title="Login"
            className="flex items-center gap-3 rounded-xl p-3 text-[#0784cc] transition-colors hover:bg-blue-50"
          >
            <LogIn size={21} className="shrink-0" />
            <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Login
            </span>
          </Link>

          <Link
            href="/register"
            title="Register"
            className="flex items-center gap-3 rounded-xl bg-[#0784cc] p-3 text-white transition-colors hover:bg-blue-700"
          >
            <UserPlus size={21} className="shrink-0" />
            <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Register
            </span>
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed  bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-gray-100 bg-white/95 p-2 shadow-2xl backdrop-blur-md lg:hidden">
        {navigation.slice(0, 3).map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1 rounded-xl px-3 py-2 text-gray-500 transition hover:bg-blue-50 hover:text-[#0784cc]"
            >
              <Icon size={20} />
              <span className="text-[10px] font-semibold">{item.label}</span>
            </Link>
          );
        })}

        <Link
          href="/login"
          className="flex flex-col items-center gap-1 rounded-xl bg-[#0784cc] px-3 py-2 text-white"
        >
          <LogIn size={20} />
          <span className="text-[10px] font-semibold">Login</span>
        </Link>
      </nav>
    </>
  );
};

export default AboutSidebar;
