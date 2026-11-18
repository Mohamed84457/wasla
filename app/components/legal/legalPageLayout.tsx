"use client"
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
  sections: LegalSection[];
}

export default function LegalPageLayout({
  title,
  subtitle,
  icon,
  sections,
}: LegalPageLayoutProps) {
  const [nowYear, setNowYear] = useState<null | number>();
  useEffect(() => {
    setNowYear(new Date().getFullYear());
  }, []);
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Back to home */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#0784cc]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Wasla
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0784cc]">
            {icon || <ShieldCheck className="h-7 w-7" />}
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#0784cc]">
            Wasla / Legal
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {subtitle}
          </p>

          <p className="mt-4 text-xs text-slate-400">
            Last updated: November 7, 2026
          </p>
        </header>

        {/* Legal content */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="space-y-9">
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="mb-3 text-lg font-bold text-gray-900">
                  {index + 1}. {section.title}
                </h2>

                <div className="space-y-3 text-sm leading-7 text-slate-600">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          {/* Contact */}
          <div className="mt-12 rounded-xl border border-sky-100 bg-sky-50 p-5">
            <h2 className="font-semibold text-gray-900">Need help?</h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              For questions about these legal documents, contact the Wasla team
              at{" "}
              <strong className="text-[#0784cc]">
                [Your official contact email]
              </strong>
              .
            </p>
          </div>

          {/* Other legal pages */}
          <div className="mt-8 flex flex-wrap gap-5 border-t border-slate-100 pt-6 text-sm font-medium">
            <Link
              href="/terms"
              className="text-slate-600 transition hover:text-[#0784cc]"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/privacy-policy"
              className="text-slate-600 transition hover:text-[#0784cc]"
            >
              Privacy Policy
            </Link>
          </div>
        </article>

        {/* Footer */}
        <footer className="py-8 text-center text-xs text-slate-400">
          © {nowYear} Wasla. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
