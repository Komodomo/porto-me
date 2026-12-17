import Navbar from "@/components/navbar";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { Mail, Instagram, Linkedin, Github, GraduationCap, Briefcase, FileText } from 'lucide-react';

const education = [
  {
    institution: "Telkom University Surabaya",
    role: "Informatics Engineering",
    period: "2025 – Present",
    description:
      "Pursuing an undergraduate degree in Informatics Engineering with a focus on software development.",
  },
  {
    institution: "Telkom Banjarbaru Vocational High School",
    role: "Software Engineering (RPL)",
    period: "2022 – 2025",
    description:
      "Built a foundation in web development, databases, and software engineering fundamentals.",
  },
];

interface ExperienceRole {
  title: string;
  period?: string;
  description: string;
}

interface ExperienceItem {
  organization: string;
  period: string;
  roles: ExperienceRole[];
}

const experience: ExperienceItem[] = [
  {
    organization: "HMIF Telkom University Surabaya",
    period: "2025 – Present",
    roles: [
      {
        title: "Coordinator of Internal",
        period: "2026 – Present",
        description:
          "Leading internal affairs and coordination within Himpunan Mahasiswa Informatika.",
      },
      {
        title: "Member of Hublu",
        period: "2025 – 2026",
        description:
          "Part of the External Relations (Hubungan Luar) division, supporting partnerships and external communication.",
      },
    ],
  },
  {
    organization: "Personal & Independent Projects",
    period: "2024 – Present",
    roles: [
      {
        title: "Full-Stack & Mobile Developer",
        description:
          "Building web and mobile apps with Next.js, TypeScript, Golang, Laravel, and Flutter.",
      },
    ],
  },
];

export default function About() {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      <Navbar />
      <Container>
        <main className="flex flex-col gap-6 sm:gap-8 py-24">

          {/* Image Section */}
          <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
            <div className="flex-1 space-y-2 text-left">
              <div className="flex gap-4 items-center justify-center mb-8 mt-12 md:mt-4 lg:mt-2">
                <div className="w-1/3 h-[200px] flex items-center justify-center relative overflow-hidden rounded-lg">
                  <img
                    src="/images/banner-profile/panglipuran.jpg"
                    alt="Myself"
                    className="rounded-lg object-cover w-full h-full object-center scale-150"
                  />
                  <span className="absolute bottom-2 ml-2 right-2 bg-black/50 text-white px-2 py-1 rounded-md text-sm">
                    It&apos;s me
                  </span>
                </div>
                <div className="w-2/3 h-[200px] flex items-center justify-center relative">
                  <img
                    src="/images/banner-profile/gwkbali.jpeg"
                    alt="header"
                    className="rounded-lg object-cover w-full h-full object-[50%_70%]"
                  />
                  <span className="absolute bottom-2 ml-2 right-2 bg-black/50 text-white px-2 py-1 rounded-md text-sm">
                    Garuda Wisnu Kencana, Bali.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Intro Section */}
          <section className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                <span className="inline-block hover:underline decoration-2 cursor-pointer">
                  About
                </span>
              </h1>
              <p className="text-md sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400">
                Get to Know Me
              </p>
            </div>

            <div className="w-full md:w-2/3 sm:text-lg text-zinc-600 dark:text-zinc-400 space-y-4 leading-relaxed">
              <p>
                Hello! I&apos;m <span className="font-bold text-black dark:text-white">Rafi Mahendra</span>, an Informatics Engineering student at{" "}
                <a
                  href="https://surabaya.telkomuniversity.ac.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-red-500 text-black dark:text-white hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  Telkom University Surabaya
                </a>{" "}
                &apos;25 and part of{" "}
                <a
                  href="https://www.instagram.com/hmif.telkomsurabaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-red-500 text-black dark:text-white hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  Himpunan Mahasiswa Informatika Telkom University Surabaya
                </a>
                .
              </p>
              <p>
                Previously, I graduated in 2025 from{" "}
                <a
                  href="https://www.smktelkom-bjb.sch.id/web/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-red-500 text-black dark:text-white hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  Telkom Banjarbaru Vocational High School
                </a>{" "}
                majoring in Software Engineering. I enjoy building web and mobile apps while continuously exploring new tools across the full-stack ecosystem.
              </p>
              <p>
                Outside of coding, I like exploring new tech and spending time in nature. I also unwind by watching movies and anime, playing games, listening to music, andddd should i say scrolling?
              </p>
            </div>
          </section>

          {/* Education & Experience Section */}
          <section className="my-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                  <span className="inline-block hover:underline decoration-2 cursor-pointer">
                    Journey
                  </span>
                </h1>
                <p className="text-md sm:text-lg text-zinc-600 dark:text-zinc-400">
                  Education &amp; experience highlights
                </p>
              </div>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors w-fit"
              >
                <FileText className="w-4 h-4" />
                View Full Resume
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Education */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                  <GraduationCap className="w-5 h-5 text-zinc-500" />
                  <h2 className="text-xl font-semibold">Education</h2>
                </div>
                <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2.5 pl-6 space-y-6">
                  {education.map((item) => (
                    <div key={item.institution} className="relative space-y-1">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600 ring-4 ring-white dark:ring-zinc-950" />
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                        {item.institution}
                      </h3>
                      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.role}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience & Organization */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                  <Briefcase className="w-5 h-5 text-zinc-500" />
                  <h2 className="text-xl font-semibold">Experience</h2>
                </div>
                <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2.5 pl-6 space-y-6">
                  {experience.map((item) => (
                    <div key={item.organization} className="relative space-y-2">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600 ring-4 ring-white dark:ring-zinc-950" />
                      <div>
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          {item.period}
                        </span>
                        <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                          {item.organization}
                        </h3>
                      </div>
                      <div className="space-y-3 pt-0.5">
                        {item.roles.map((role) => (
                          <div key={role.title} className="space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                {role.title}
                              </p>
                              {role.period && (
                                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                                  ({role.period})
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              {role.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="w-full border-t-2 border-zinc-200 dark:border-zinc-600 my-6" />

          {/* Contact Section */}
          <section className="space-y-6">
            <div className="">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                <span className="inline-block hover:underline decoration-2 cursor-pointer">
                  Let&apos;s Connect
                </span>
              </h1>
              <p className="text-md sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400">
                Find me on these platforms (Tak kenal maka tak tau)
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base md:text-lg">
                <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base md:text-lg">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Email -</span>
                  <a
                    href="mailto:rafimahendra635@gmail.com"
                    className="underline hover:text-primary transition-colors truncate"
                  >
                    komoradev@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base md:text-lg">
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Instagram -</span>
                <a
                  href="https://www.instagram.com/ramhendra_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary transition-colors"
                >
                  instagram.com/ramhendra_
                </a>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base md:text-lg">
                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Linkedin -</span>
                <a
                  href="https://www.linkedin.com/in/rafimahendrakomo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary transition-colors"
                >
                  linkedin.com/in/rafimahendrakomo/
                </a>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base md:text-lg">
                <Github className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Github -</span>
                <a
                  href="https://github.com/Komodomo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary transition-colors"
                >
                  github.com/Komodomo
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </Container>
    </div>
  );
}
