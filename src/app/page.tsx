import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import TechCard from "@/components/tech-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      <Navbar />
      <Container>
        <main className="flex flex-col gap-12 sm:gap-20 py-20 sm:py-24">
          {/* Hero Section */}
          <section
            id="home"
            className="flex flex-col items-center justify-center
            py-20 px-4 sm:py-28 sm:px-8 lg:py-36 lg:px-16
            relative bg-[linear-gradient(to_right,#80808012_2px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_2px)]
            bg-[size:42px_42px]
            [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent),linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]
            [mask-composite:intersect]"
          >
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-3.5 py-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 backdrop-blur-sm">
                <MapPin className="w-3.5 h-3.5" />
                <span>Surabaya, Indonesia</span>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <span>Informatics Engineering Student</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                  Hi, I&apos;m Rafi Mahendra
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto">
                  Also known as <span className="font-medium text-zinc-900 dark:text-zinc-100">Komodomo</span>. I&apos;m studying Informatics Engineering while building web and mobile projects across frontend and backend—mostly figuring things out by shipping and learning along the way.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Button asChild size="default">
                  <Link href="#projects" className="inline-flex items-center gap-2">
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="default">
                  <Link href="/about">About Me</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="space-y-8 px-4 sm:px-0">
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Projects</h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
              {/* Project Card */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 sm:p-6">
                <div className="relative w-full aspect-video">
                  {false ? (
                    <Image
                      src=""
                      alt="Project 1"
                      fill
                      className="rounded-lg object-cover"/>
                  ) : null}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mt-4">Project Name</h3>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
                  Project description goes here
                </p>
              </div>
            </div>
          </section>

          {/* TechStack Section */}
          <section id="tech" className="space-y-8 px-4 sm:px-0">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">Tools & Technologies</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Technologies and tools I use to bring ideas to life</p>
            </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" name="Next.js" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" name="TypeScript" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" name="Tailwind CSS" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" name="Golang" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" name="Laravel" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" name="PHP" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" name="MySQL" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" name="Supabase" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg" name="Firebase" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" name="Flutter" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" name="Git" />
              <TechCard icon="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" name="Figma" />
            </div>
          </section>
        </main>
        <Footer />
      </Container>
    </div>
  );
}
