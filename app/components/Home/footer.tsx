"use client";
import Link from "next/link";
import { House, Wrench } from "lucide-react";
import { useEffect, useState } from "react";

const Footer = () => {
  const [nowYear, setNowYear] = useState<number | null>(null);
  useEffect(() => {
    setNowYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="bg-[#172f49] px-5 py-12 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="relative">
                <House size={35} />
                <Wrench
                  size={15}
                  className="absolute bottom-0 right-0 rounded-full bg-[#172f49]"
                />
              </div>

              <span className="text-2xl font-bold">HomeFix</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-300">
              Connecting people with professionals to make everyday services
              easier.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-5 font-bold">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/login" className="hover:text-white">
                Login
              </Link>
              <Link href="/register" className="hover:text-white">
                Register
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-bold">Get Started</h3>

            <p className="text-sm leading-7 text-gray-300">
              Join our platform and discover a better way to find and request
              professional services.
            </p>

            <Link
              href="/register"
              className="mt-5 inline-block rounded-lg bg-[#0784cc] px-6 py-3 text-sm font-semibold transition hover:bg-blue-600"
            >
              Join Our Platform
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
          © {nowYear} HomeFix. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
