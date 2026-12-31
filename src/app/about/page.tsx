import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, CircleStar, Trophy } from "lucide-react";
import { StickyNav } from "@/components/nav";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { Tag } from "@/components/tag";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";
import { GlassIcon } from "@/components/glass-icon";

const title = "Julia Bizol | About";
const description = SITE_DESCRIPTION;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const skills = [
  "Product Thinking",
  "Systems Thinking",
  "Product Discovery",
  "User Research",
  "Product Analytics",
  "Usability Testing",
  "Interaction Design",
  "Design Systems",
  "Accessibility",
  "AI Product Design",
];

const experience = [
  {
    period: "2026 – Present",
    title: "Product Designer",
    org: "Acuity Insights · Education Technology",
    desc: "Lead end-to-end product design for SaaS solutions supporting higher education admissions and candidate assessment at scale. Drive product discovery and design across complex, multi-user workflows, translating research, customer feedback, and product insights into actionable design opportunities. Partner with Product, Engineering, Research, and Product Marketing to shape product direction, improve user experiences and operational efficiency, and contribute to scalable design patterns across a multi-product ecosystem.",
    logo: "/acuity-insights-logo.png",
    company: "Acuity Insights",
  },
  {
    period: "2024 – 2026",
    title: "Product Designer",
    org: "PetScreening · Pet & Hospitality Technology",
    desc: "Led product design across consumer products and platforms supporting complex operational workflows, balancing user needs, business goals, and technical constraints. Combined product analytics, user research, and usability testing to identify opportunities, validate ideas, and guide product decisions. Collaborated closely with Product and Engineering, contributed to a scalable Design System, and explored AI-powered product experiences.",
    logo: "/ps-logo.png",
    company: "PetScreening",
  },
  {
    period: "2021 – 2024",
    title: "Senior UX Designer",
    org: "McFadyen Digital · E-commerce & Marketplaces",
    desc: "Designed end-to-end experiences for enterprise e-commerce and marketplace products, translating complex business requirements into intuitive user experiences. Facilitated workshops, presented UX strategies to stakeholders, and partnered with cross-functional teams across multiple B2B and B2C engagements, including Fortune 500 clients. Promoted to Senior UX Designer and twice recognized with the Unsung Hero Award.",
    logo: "/mcf-logo.png",
    company: "McFadyen Digital",
  },
  {
    period: "2020 – 2021",
    title: "UX Designer",
    org: "Henry Schein · Healthcare Technology",
    desc: "Improved the customer experience of a B2B e-commerce platform through UX improvements, responsive design, and close collaboration with Marketing and Engineering, strengthening usability and information architecture across key customer journeys.",
    logo: "/hs-logo.png",
    company: "Henry Schein",
  },
  {
    period: "2015 – 2020",
    title: "UX Designer",
    org: "Autoimpact · Automotive Technology",
    desc: "Built the company's digital products from research through implementation, conducting field research, designing mobile applications, websites, and customer-facing experiences while working directly with business stakeholders to translate user needs into practical product solutions.",
    logo: "/ai-logo.png",
    company: "Autoimpact",
  },
  {
    period: "2014 – 2015",
    title: "UI Designer",
    org: "Shaw and Partners · Digital Product Agency",
    desc: "Began my design career creating responsive websites and digital experiences for U.S. clients, building the visual design foundation that later evolved into product design.",
    logo: "/sp-logo.png",
    company: "Shaw and Partners",
  },
];

const education = [
  {
    period: "2022–2023",
    qualification: "Postgraduate Degree in UX Design",
    institution: "PUCRS — Pontifical Catholic University of Rio Grande do Sul",
    desc: [
      "Completed a multidisciplinary postgraduate program covering UX research, interaction and service design, accessibility, design systems, conversational interfaces, and data visualization, with faculty including Don Norman, Tomer Sharon, and Joe Natoli.",
      "For my final project, I conducted usability testing on an e-commerce website, analyzed the findings, and prioritized recommendations based on the issues users encountered.",
    ],
    logo: "/pucrs-logo.png",
    school: "PUCRS",
  },
  {
    period: "2020",
    qualification: "UX Design Nanodegree",
    institution: "Udacity",
    desc: [
      "Completed a project-based program covering the UX design process, from user research and problem definition to prototyping, usability testing, and developer handoff. Coursework emphasized translating research findings into design decisions and refining interactive prototypes through user feedback.",
      "For my course project, I designed an app offering art courses, with a concept for using image recognition to help learners evaluate the artwork they created during lessons.",
    ],
    logo: "/udacity-logo.png",
    school: "Udacity",
  },
  {
    period: "2011–2013",
    qualification: "Technology Degree in Graphic Design",
    institution: "UNIVALI — Universidade do Vale do Itajaí",
    desc: [
      "Completed an undergraduate degree in Graphic Design, with coursework that also included web design and HTML fundamentals, connecting visual communication with the design and implementation of digital interfaces.",
      "For my final project, I developed a comprehensive design project for a sporting event, bringing together visual identity, a website, promotional materials, and on-site signage.",
    ],
    logo: "/univali-logo.png",
    school: "UNIVALI",
  },
];

const achievementIcons = { circleStar: CircleStar, trophy: Trophy };

const achievements = [
  {
    icon: "circleStar" as const,
    label: "Winner, AI Ideathon (Hackathon)",
    meta: "IXDA Florianópolis · 2026",
    desc: "Won first place in the AI Ideathon, an AI-focused hackathon, by developing a solution to a real-world problem through collaborative product thinking and rapid prototyping.",
    linkLabel: "View announcement",
    linkHref:
      "https://www.instagram.com/p/DZXdOBMFQaz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    icon: "trophy" as const,
    label: "Unsung Hero Award",
    meta: "McFadyen Digital · Two-time recipient",
    desc: "Recognized twice for exceptional client focus, ownership, collaboration, and commitment to delivering high-quality work.",
    linkLabel: "View certificate",
    linkHref:
      "https://www.linkedin.com/posts/juliabizol_im-thrilled-to-share-that-ive-been-recognized-share-7168451255999029248-Pd8D/?utm_source=share&utm_medium=member_desktop&rcm=ACoAABEH1KcBKiH2pZxuz6R28l0ZrDgFnNGo_4E",
  },
];

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  /** Optional photo path (e.g. "/testimonials/maryin-ortiz.jpg"). Falls back to initials. */
  avatar?: string;
};

/** First and last initials, e.g. "Gustavo Felix Gomes" → "GG". */
function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

const testimonials: Testimonial[] = [
  {
    quote:
      "When working on the Design System, Julia consistently brought thoughtful and well-considered solutions. She was able to identify opportunities for improvement, connect them with broader product needs, and propose solutions that helped make the system more consistent, scalable, and useful for the teams working with it.",
    name: "Maryin Ortiz",
    title: "Senior UX/UI Designer · Design Systems Lead",
  },
  {
    quote:
      "Julia consistently demonstrated professionalism, ownership, and a commitment to quality. She communicates effectively, continuously seeks new knowledge, and goes above and beyond to deliver outstanding work. She is the kind of professional I would always want on my teams.",
    name: "Victor Melo",
    title: "Project Manager · Former Manager",
  },
  {
    quote:
      "Julia has a great ability to understand user needs and turn insights into practical, effective solutions. She also shared her expertise by leading a UX workshop that was incredibly valuable for our team. Her dedication, knowledge, and collaborative mindset made a lasting impact, and I highly recommend her as a UX professional.",
    name: "Gustavo Felix Gomes",
    title: "Data Engineer",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "" },
          { name: "About", path: "/about" },
        ])}
      />
      <StickyNav />
      <main>

        {/* 1. Introduction */}
        <section className="w-full">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 pt-16 md:pt-20 pb-16 md:pb-20">
            <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-20">
              {/* Photo */}
              <div className="relative isolate w-full lg:w-[400px] lg:shrink-0">
                {/* Glow sits behind the photo (-z-10 within this isolated stacking context) */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-10 -right-10 -z-10 h-[200px] w-[200px] rounded-full opacity-40 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, var(--color-violet-800), transparent 70%)",
                    filter: "blur(60px)",
                  }}
                />
                <div className="relative h-[360px] sm:h-[460px] lg:h-[500px] overflow-hidden rounded-2xl">
                  <Image
                    src="/julia.jpeg"
                    alt="Julia Bizol"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 20%" }}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)"
                    quality={90}
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="max-w-[760px]">
                <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300 mb-5 md:mb-6">
                  ABOUT ME
                </p>
                <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-7 md:mb-9">
                  Turning complex problems into scalable solutions
                </h1>
                <p className="text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-slate-300 mb-5">
                  Over the past nine years, I&apos;ve worked on products with very
                  different users, constraints, and business models. What has
                  stayed the same is what motivates me: understanding complex
                  problems, asking better questions, and helping teams build
                  products that are useful, scalable, and grounded in thoughtful
                  decisions.
                </p>
                <p className="text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-slate-300 mb-5">
                  I enjoy working in close partnership with Product and
                  Engineering, bringing research, product thinking, and evidence
                  together to help teams make better product decisions.
                </p>
                <p className="text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-slate-300">
                  Whether I&apos;m improving an existing product, designing a new
                  experience, or building the foundations of a Design System,
                  I&apos;m driven by curiosity, collaboration, and the belief that
                  better decisions lead to better products.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Experience */}
        <section className="w-full border-t border-slate-800/60">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 py-16 md:py-20">
            <div className="mb-10 md:mb-12 flex flex-col gap-3">
              <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300">
                EXPERIENCE
              </p>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.01em] text-white">
                Career Journey
              </h2>
              <p className="text-[16px] leading-[26px] text-slate-300 max-w-xl">
                The experiences that shaped how I think, collaborate, and design
                products today.
              </p>
            </div>
            <div className="flex flex-col">
              {experience.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-12 py-8 md:py-10 border-t border-slate-800/60"
                >
                  <div className="flex items-start gap-4">
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      width={56}
                      height={56}
                      className="shrink-0"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-slate-400 mb-1">
                        {item.period}
                      </p>
                      <p className="text-[15px] font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-[13px] text-slate-400 mt-0.5">{item.org}</p>
                    </div>
                  </div>
                  <p className="text-[16px] leading-[26px] text-slate-300 max-w-[68ch]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Resume CTA continuation */}
            <div className="border-t border-slate-800/60" />
            <div className="pt-14 md:pt-16 max-w-[600px]">
              <h3 className="text-[20px] md:text-[24px] font-semibold text-white mb-4 md:mb-5">
                Want to see the full story?
              </h3>
              <p className="text-[16px] leading-[26px] text-slate-300 mb-6">
                Download my résumé for a more detailed overview of my
                experience, projects, and accomplishments.
              </p>
              <a
                href="/Julia_Bizol_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 hover:border-slate-500 active:border-slate-500 active:scale-[0.98] transition-all duration-200 ease-out px-7 py-[14px] text-[15px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 10l5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 15V3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download résumé
              </a>
            </div>
          </div>
        </section>

        {/* 3. Education */}
        <section className="w-full border-t border-slate-800/60">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 py-16 md:py-20">
            <div className="mb-10 md:mb-12 flex flex-col gap-3">
              <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300">
                EDUCATION
              </p>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.01em] text-white">
                Academic Background
              </h2>
            </div>
            <div className="flex flex-col">
              {education.map((item) => (
                <div
                  key={item.qualification}
                  className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-12 py-8 md:py-10 last:pb-0 border-t border-slate-800/60"
                >
                  <div className="flex items-start gap-4">
                    <Image
                      src={item.logo}
                      alt={`${item.school} logo`}
                      width={56}
                      height={56}
                      className="shrink-0"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-slate-400 mb-1">
                        {item.period}
                      </p>
                      <h3 className="text-[15px] font-semibold text-white">
                        {item.qualification}
                      </h3>
                      <p className="text-[13px] text-slate-400 mt-0.5">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 max-w-[68ch]">
                    {item.desc.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-[16px] leading-[26px] text-slate-300"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Testimonials */}
        <section className="w-full border-t border-slate-800/60">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 py-16 md:py-20">
            <div className="mb-10 md:mb-12 flex flex-col gap-3">
              <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300">
                TESTIMONIALS
              </p>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.01em] text-white">
                What People Say
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between gap-5 rounded-xl border border-slate-700 bg-slate-800/50 p-6 pb-[23px] md:p-8 md:pb-[31px]"
                >
                  <div>
                    {/* Inline SVG so the mark renders identically on every device (no font fallback). */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 31 25"
                      className="block h-5 w-auto text-violet-900/50"
                      fill="currentColor"
                    >
                      <path d="M0 18C0 9 4 3 11 0l1.5 2.2C8.5 4.5 6.5 7.5 6.6 11A7 7 0 1 1 0 18Z" />
                      <path d="M17 18C17 9 21 3 28 0l1.5 2.2C25.5 4.5 23.5 7.5 23.6 11A7 7 0 1 1 17 18Z" />
                    </svg>
                    <blockquote className="mt-3 text-[16px] leading-[26px] text-slate-300">
                      {t.quote}
                    </blockquote>
                  </div>
                  <div className="flex items-center gap-3 pt-5 border-t border-slate-700">
                    {t.avatar ? (
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={40}
                        height={40}
                        className="size-10 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/15 text-[14px] font-semibold text-violet-200"
                      >
                        {getInitials(t.name)}
                      </span>
                    )}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[14px] font-semibold text-white">
                        {t.name}
                      </span>
                      <span className="text-[12px] md:text-[13px] text-slate-400">
                        {t.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Skills & Expertise */}
        <section className="w-full border-t border-slate-800/60">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 py-16 md:py-20">
            <div className="w-full md:w-2/3 lg:w-1/2">
              <div className="mb-10 md:mb-12 flex flex-col gap-3">
                <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300">
                  EXPERTISE
                </p>
                <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.01em] text-white">
                  Core Capabilities
                </h2>
                <p className="text-[16px] leading-[26px] text-slate-300 max-w-xl">
                  A multidisciplinary approach to designing products that
                  balance user needs, business goals, and technical
                  constraints.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <Tag key={skill} variant="neutral" size="md">
                    {skill}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Recognition & Achievements */}
        <section className="w-full border-t border-slate-800/60">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20 py-16 md:py-20">
            <div className="mb-10 md:mb-12 flex flex-col gap-3">
              <p className="text-[13px] font-medium tracking-[0.03em] text-violet-300">
                RECOGNITION
              </p>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.01em] text-white">
                Awards &amp; Achievements
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-6">
              {achievements.map((item) => {
                const Icon = achievementIcons[item.icon];
                return (
                  <div
                    key={item.label}
                    className="flex h-full flex-col gap-3 rounded-xl border border-slate-700 bg-slate-800/50 p-6 md:p-7"
                  >
                    <GlassIcon icon={Icon} className="mb-2" />
                    <h3 className="text-[17px] md:text-[18px] font-semibold text-white">
                      {item.label}
                    </h3>
                    <p className="text-[13px] text-slate-400">{item.meta}</p>
                    <p className="text-[14px] leading-[22px] text-slate-300">
                      {item.desc}
                    </p>
                    <a
                      href={item.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pb-1 -mb-1 text-[14px] font-medium text-violet-300 hover:text-white active:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      {item.linkLabel}
                      <ExternalLink size={14} strokeWidth={2} />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. My Process */}
        <Process divider />

        <Contact divider />
      </main>
    </div>
  );
}
