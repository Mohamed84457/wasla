"use client";

import { Link } from "@/i18n/navigation";
import { House, Wrench, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("Footer");
  const [currentYear, setCurrentYear] = useState("");

  useEffect(() => {
    setCurrentYear(String(new Date().getFullYear()));
  }, []);

  // Replace these placeholders with your actual Wasla contact details.
  const contactInfo = {
    email: "support@wasla.com",
    phone: "+201207066028",
    linkedin: "https://www.linkedin.com/company/your-company",
    facebook: "https://www.facebook.com/your-page",
    instagram: "https://www.instagram.com/your-page",
  };

  return (
    <footer
      id="contactUs"
      className="border-t border-border bg-card px-5 py-12 text-card-foreground lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="relative">
                <Image
                  src="/waslalogo.png"
                  width={40}
                  height={40}
                  alt="wasla"
                  className=" rounded-md"
                />
              </div>

              <span className="text-2xl font-bold text-primary-color">{t("brand")}</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-secondary-text">
              {t("tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-bold">{t("quickLinks")}</h3>

            <div className="flex flex-col gap-3 text-sm text-secondary-text">
              <Link href="/" className="transition hover:text-primary-color">
                {t("home")}
              </Link>

              <Link href="/about" className="transition hover:text-primary-color">
                {t("aboutUs")}
              </Link>

              <Link
                href="/#services"
                className="transition hover:text-primary-color"
              >
                {t("services")}
              </Link>

              <Link href="/login" className="transition hover:text-primary-color">
                {t("login")}
              </Link>

              <Link
                href="/register"
                className="transition hover:text-primary-color"
              >
                {t("register")}
              </Link>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 font-bold">{t("contactUs")}</h3>

            <div className="flex flex-col gap-4 text-sm text-secondary-text">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 transition hover:text-primary-color"
              >
                <Mail size={18} className="shrink-0" />
                {contactInfo.email}
              </a>

              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-center gap-3 transition hover:text-primary-color"
              >
                <Phone size={18} className="shrink-0" />
                {contactInfo.phone}
              </a>

              {/* Social Media */}
              <div className="mt-2">
                <p className="mb-3 font-semibold text-primary-text">{t("followUs")}</p>

                <div className="flex items-center gap-4">
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="transition hover:text-primary-color"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </g>
                    </svg>
                  </a>

                  <a
                    href={contactInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="transition hover:text-primary-color"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                      />
                    </svg>
                  </a>

                  <a
                    href={contactInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="transition hover:text-primary-color"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      >
                        <rect
                          width="20"
                          height="20"
                          x="2"
                          y="2"
                          rx="5"
                          ry="5"
                        />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />
                      </g>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-secondary-text">
          © {currentYear} {t("brand")}. {t("rightsReserved")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
