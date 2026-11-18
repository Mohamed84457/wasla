import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  FolderGit2,
  Share2,
  Palette,
  Smartphone,
  Users,
  Target,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import Navbar from "@/app/components/Home/navBar";
import Footer from "@/app/components/Home/footer";
import AboutSidebar from "@/app/components/Home/sideBar";

const teamGroups = [
  {
    title: "Backend Development",
    description: "Building the foundation that powers our platform.",
    icon: Code2,
    members: [
      { name: "Mostafa Yaser", role: ".NET Backend Developer" },
      { name: "Samy Aymen", role: ".NET Backend Developer" },
    ],
  },
  {
    title: "UI/UX Design",
    description: "Creating intuitive and user-friendly experiences.",
    icon: Palette,
    members: [
      { name: "Shahd Alsawy", role: "UI/UX Designer" },
      { name: "Hager Ali", role: "UI/UX Designer" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Turning designs and ideas into interactive experiences.",
    icon: Code2,
    members: [
      {
        name: "Mohamed Eldamaty",
        role: "Frontend Developer",
        featured: true,
      },
      { name: "Esraa Fawzy", role: "Frontend Developer" },
    ],
  },
  {
    title: "Mobile Development",
    description: "Bringing our platform to mobile devices.",
    icon: Smartphone,
    members: [
      { name: "Kareem Arafat", role: "Flutter Developer" },
      { name: "Zeyad Abdrabo", role: "Flutter Developer" },
      { name: "Omar Elatar", role: "Flutter Developer" },
    ],
  },
  {
    title: "Artificial Intelligence",
    description: "Exploring intelligent solutions for real-world problems.",
    icon: BrainCircuit,
    members: [{ name: "Fares Amer", role: "AI Developer" }],
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make finding and requesting professional services easier by connecting people with the right professionals through one convenient platform.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    description:
      "To create a smarter and more accessible service ecosystem where technology simplifies everyday challenges and helps communities.",
  },
  {
    icon: Handshake,
    title: "Our Approach",
    description:
      "We combine modern design, reliable software engineering, mobile technology, and artificial intelligence to deliver a connected experience.",
  },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutSidebar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eff8ff] via-white to-[#ecfdf5]" id="overview">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0784cc]">
              <Sparkles size={16} />
              Get to Know Us
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
              Technology That Makes
              <span className="block text-[#0784cc]">
                Everyday Services Easier
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#64748b] sm:text-lg">
              We are a multidisciplinary team passionate about building
              technology that connects people with professional service
              providers, simplifies service requests, and helps address
              real-world problems through intelligent solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0784cc] px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Join Our Platform
                <ArrowRight size={19} />
              </Link>

              <Link
                href="#our-team"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-4 font-semibold text-[#111827] transition hover:border-[#0784cc] hover:text-[#0784cc]"
              >
                Meet Our Team
                <Users size={19} />
              </Link>
            </div>
          </div>

          {/* Team Illustration */}
          <div className="relative mx-auto flex min-h-[350px] w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

            <div className="relative w-full rounded-[2rem] border border-white bg-white/80 p-8 shadow-2xl shadow-blue-100 backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Code2,
                    title: "Development",
                    color: "bg-blue-100 text-[#0784cc]",
                  },
                  {
                    icon: Palette,
                    title: "Creative Design",
                    color: "bg-purple-100 text-purple-600",
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile Apps",
                    color: "bg-teal-100 text-teal-600",
                  },
                  {
                    icon: BrainCircuit,
                    title: "AI Solutions",
                    color: "bg-orange-100 text-orange-600",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-gray-100 bg-white p-6 text-center"
                    >
                      <div
                        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                      >
                        <Icon size={27} />
                      </div>
                      <p className="mt-4 text-sm font-bold text-[#111827]">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-[#0784cc] p-5 text-white">
                <div className="flex items-center gap-3">
                  <Users size={28} />
                  <div>
                    <p className="font-bold">One Team, One Goal</p>
                    <p className="text-sm text-blue-100">
                      Working together to build something meaningful.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Platform */}
      <section className="px-5 py-20 lg:px-8" id="who-we-are">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-[#0784cc]">WHO WE ARE</span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111827] sm:text-4xl">
              More Than a Service Platform
            </h2>

            <p className="mt-6 leading-8 text-[#64748b]">
              We are building a platform that brings customers and professional
              service providers together in one place. Our goal is to make
              discovering services, comparing offers, discussing prices, and
              managing service requests a smoother experience.
            </p>

            <p className="mt-4 leading-8 text-[#64748b]">
              Beyond connecting people with professionals, our platform also
              addresses community needs through damage reporting. Users can
              share photos and location details of damaged places, while
              AI-assisted analysis helps provide useful information about
              reported damage.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Connecting customers with skilled professionals.",
                "Making service offers and price negotiation easier.",
                "Supporting community damage reporting.",
                "Using technology and AI to solve practical problems.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#14b8a6]"
                  />
                  <p className="text-sm font-medium text-[#334155]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission / Vision / Approach */}
          <div className="space-y-5">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0784cc]">
                    <Icon size={27} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#111827]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#64748b]">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mohamed's Highlight */}
      <section className="overflow-hidden bg-[#f0f9ff] px-5 py-20 lg:px-8" id="featured-developer">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-white shadow-xl shadow-blue-100/60 lg:grid-cols-5">
            <div className="relative flex min-h-[300px] items-center justify-center bg-gradient-to-br from-[#0784cc] to-[#075985] p-10 lg:col-span-2 lg:min-h-[400px]">
              <div className="absolute h-64 w-64 rounded-full border border-white/20" />
              <div className="absolute h-48 w-48 rounded-full border border-white/20" />

              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-4 border-white/30 bg-white/15 text-5xl font-bold text-white shadow-2xl backdrop-blur">
                ME
              </div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-bold text-[#0784cc]">
                Frontend Development
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:col-span-3 lg:p-14">
              <span className="font-semibold text-[#0784cc]">
                MEET ONE OF OUR DEVELOPERS
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#111827]">
                Mohamed Eldamaty
              </h2>

              <p className="mt-2 font-semibold text-[#0784cc]">
                Frontend Developer
              </p>

              <p className="mt-6 leading-8 text-[#64748b]">
                I focus on transforming ideas and UI/UX designs into responsive,
                interactive, and user-friendly web experiences. My role is to
                connect design with functionality and make the platform easy and
                comfortable to use.
              </p>

              <p className="mt-4 leading-8 text-[#64748b]">
                Working with modern web technologies such as React, Next.js,
                TypeScript, and Tailwind CSS, I build reusable components,
                develop responsive interfaces, and integrate frontend
                applications with backend APIs.
              </p>

              <p className="mt-4 leading-8 text-[#64748b]">
                I enjoy solving problems, learning new technologies, and
                continuously improving the way users interact with web
                applications.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "REST APIs",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-[#0784cc]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <a
                  href="https://github.com/Mohamed84457"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohamed's GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:border-[#0784cc] hover:bg-blue-50 hover:text-[#0784cc]"
                >
                  <FolderGit2 size={21} />
                </a>

                <a
                  href="https://linkedin.com/in/mohamed-eldamaty"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohamed's LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:border-[#0784cc] hover:bg-blue-50 hover:text-[#0784cc]"
                >
                  <Share2 size={21} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section id="our-team" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold text-[#0784cc]">
              THE PEOPLE BEHIND THE PROJECT
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#111827] sm:text-4xl">
              Meet Our Team
            </h2>

            <p className="mt-4 leading-7 text-[#64748b]">
              A diverse team of developers and designers combining different
              skills and perspectives to bring our vision to life.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2.5 text-sm font-semibold text-[#0784cc]">
              <Users size={18} />
              10 Team Members · 5 Specialties
            </div>
          </div>

          <div className="space-y-14">
            {teamGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div key={group.title}>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0784cc]">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#111827]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#64748b]">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.members.map((member) => (
                      <div
                        key={member.name}
                        className={`rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                          member.featured
                            ? "border-[#0784cc] bg-blue-50/70 shadow-md shadow-blue-100"
                            : "border-gray-100 bg-white hover:border-blue-200"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${
                              member.featured
                                ? "bg-[#0784cc] text-white"
                                : "bg-gray-100 text-[#0784cc]"
                            }`}
                          >
                            {getInitials(member.name)}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-[#111827]">
                                {member.name}
                              </h4>

                              {member.featured && (
                                <span className="rounded-full bg-blue-100 px-2 py-1 text-[10px] font-bold text-[#0784cc]">
                                  Featured
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm text-[#64748b]">
                              {member.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#0784cc] to-[#0b719f] px-7 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Be Part of Our Journey
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Whether you are looking for a professional service or want to offer
            your skills, our platform brings opportunities and people together.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-[#0784cc] transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Get Started Today
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
