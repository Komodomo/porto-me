"use client"
import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Award, Calendar, Expand, ExternalLink, Pin, Trophy } from "lucide-react";

type CertificateType = "achievement" | "training";

interface Certificate {
  type: CertificateType;
  badge?: string;
  credentialId?: string;
  title: string;
  subtitle?: string;
  issuer: string;
  date: string;
  image?: string;
  credentialUrl?: string;
}

interface Memory {
  title: string;
  date: string;
  image: string;
}

const certificates: Certificate[] = [
  {
    type: "achievement",
    badge: "3rd Place",
    credentialId: "2428/LIT01/TUKS/2025",
    title: "Seed Microgrant Award 2025",
    subtitle: "Product & Manufacturing Innovation",
    issuer: "Telkom University Surabaya",
    date: "Des 2025",
    image: "https://i.pinimg.com/736x/0b/4a/b3/0b4ab3aa361415906b33be358ea45bcb.jpg",
    credentialUrl: "https://example.com",
  },
  {
    type: "training",
    badge: "Certification",
    credentialId: "1RXY26K5MXVM",
    title: "Memulai Pemrograman dengan Python",
    subtitle: "Basic Programming & Data Structures",
    issuer: "Dicoding",
    date: "Okt 2024 – Okt 2027",
    image: "https://i.pinimg.com/736x/0b/4a/b3/0b4ab3aa361415906b33be358ea45bcb.jpg",
    credentialUrl: "https://example.com",
  },
  {
    type: "achievement",
    badge: "Finalist",
    credentialId: "COMP-WEB-2025",
    title: "National Web Design Competition",
    subtitle: "UI/UX & Frontend Development",
    issuer: "TechFest Indonesia",
    date: "Aug 2025",
    image: "https://i.pinimg.com/736x/0b/4a/b3/0b4ab3aa361415906b33be358ea45bcb.jpg",
  },
  {
    type: "training",
    badge: "Training",
    credentialId: "TRN-FS-2025",
    title: "Fullstack Web Development Bootcamp",
    subtitle: "Next.js, TypeScript & Backend APIs",
    issuer: "CODER TUS",
    date: "May 2025",
    image: "https://i.pinimg.com/736x/0b/4a/b3/0b4ab3aa361415906b33be358ea45bcb.jpg",
  },
];

const memories: Memory[] = [
  {
    title: "BBQ - Kebun Raya Banua, Banjarbaru",
    date: "August 2024",
    image: "/images/memo/kebunraya.jpg",
  },
  {
    title: "Garuda Wisnu Kencana, Bali",
    date: "June 2024",
    image: "/images/banner-profile/gwkbali.jpeg",
  },
  {
    title: "Desa Adat Penglipuran, Bali",
    date: "June 2024",
    image: "/images/banner-profile/panglipuran.jpg",
  },
  {
    title: "Weekend Hangout - Surabaya",
    date: "January 2025",
    image: "/images/memo/kebunraya.jpg",
  },
];

export default function Gallery() {
  const [certFilter, setCertFilter] = useState<"all" | CertificateType>("all");
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const filteredCertificates =
    certFilter === "all"
      ? certificates
      : certificates.filter((cert) => cert.type === certFilter);

  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      <Navbar />
      <Container>
        <main className="flex flex-col gap-8 sm:gap-10 py-32 sm:py-24">
          {/* Header Section */}
          <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 px-4 sm:px-0">
            <div className="flex-1 space-y-2 text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                <span className="inline-block hover:underline decoration-2 cursor-pointer">
                  Gallery
                </span>
              </h1>
              <p className="text-md sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400">Collection of achievements and memories</p>
            </div>
          </section>

          {/* Certificates Section */}
          <section className="space-y-6 px-4 sm:px-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Pin className="w-5 h-5 text-zinc-500" />
                <h2 className="text-2xl font-bold">Certificates</h2>
              </div>

              <div className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 p-1 bg-zinc-50 dark:bg-zinc-900/60 w-fit">
                {(
                  [
                    { value: "all", label: "All" },
                    { value: "achievement", label: "Achievements" },
                    { value: "training", label: "Training" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setCertFilter(tab.value)}
                    className={`px-3 py-1 text-xs sm:text-sm font-medium rounded-md transition-colors ${
                      certFilter === tab.value
                        ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCertificates.map((cert, index) => {
                const isAchievement = cert.type === "achievement";
                return (
                  <Card
                    key={index}
                    onClick={() => cert.image && setSelectedCertificate(cert)}
                    className={`group h-full flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-200 hover:shadow-sm ${
                      cert.image ? "cursor-pointer" : ""
                    } ${
                      isAchievement
                        ? "hover:border-amber-500/40 dark:hover:border-amber-400/30"
                        : "hover:border-zinc-400 dark:hover:border-zinc-600"
                    }`}
                  >
                    <CardContent className="p-4 flex flex-col h-full justify-between gap-4">
                      <div className="space-y-3">
                        {cert.image && (
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
                            <Image
                              src={cert.image}
                              alt={cert.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                              isAchievement
                                ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20"
                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                            }`}
                          >
                            {isAchievement ? (
                              <Trophy className="w-3 h-3" />
                            ) : (
                              <Award className="w-3 h-3" />
                            )}
                            {cert.badge || (isAchievement ? "Achievement" : "Training")}
                          </span>
                          {cert.credentialId && (
                            <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 truncate">
                              {cert.credentialId}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-semibold text-base leading-snug group-hover:underline underline-offset-4 decoration-zinc-400">
                            {cert.title}
                          </h3>
                          {cert.subtitle && (
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {cert.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">
                          {cert.issuer} • {cert.date}
                        </span>
                        <div className="flex items-center gap-2.5 shrink-0">
                          {cert.credentialUrl ? (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
                            >
                              Verify
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : cert.image ? (
                            <span className="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                              View
                              <Expand className="w-3.5 h-3.5" />
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Memories Section */}
          <section className="space-y-6 px-4 sm:px-0">
            <h2 className="text-2xl font-bold">Memories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {memories.map((memory, index) => (
                <Card
                  key={index}
                  onClick={() => setSelectedMemory(memory)}
                  className="group overflow-hidden rounded-xl border cursor-pointer transition-all duration-200 hover:shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600"
                >
                  <CardContent className="p-4 flex flex-col justify-between h-full gap-4">
                    <div className="space-y-3">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
                        <Image
                          src={memory.image}
                          alt={memory.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="font-semibold text-base leading-snug group-hover:underline underline-offset-4 decoration-zinc-400">
                        {memory.title}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        {memory.date}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors shrink-0">
                        View
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </Container>

      <Dialog open={!!selectedCertificate} onOpenChange={(open) => !open && setSelectedCertificate(null)}>
        <DialogContent className="w-fit max-w-[92vw] sm:max-w-4xl p-0 overflow-hidden gap-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          {selectedCertificate && selectedCertificate.image && (
            <div className="flex flex-col">
              <div className="bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center">
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="block max-h-[78vh] w-auto max-w-full object-contain"
                />
              </div>
              <DialogHeader className="px-5 py-4 border-t border-zinc-200 dark:border-zinc-800 text-left">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <DialogTitle className="text-base sm:text-lg">{selectedCertificate.title}</DialogTitle>
                    <DialogDescription className="text-xs sm:text-sm">
                      {selectedCertificate.issuer} • {selectedCertificate.date}
                    </DialogDescription>
                  </div>
                  {selectedCertificate.credentialUrl && (
                    <a
                      href={selectedCertificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:text-zinc-600 dark:hover:text-zinc-300 shrink-0"
                    >
                      Verify
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </DialogHeader>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedMemory} onOpenChange={(open) => !open && setSelectedMemory(null)}>
        <DialogContent className="w-fit max-w-[92vw] sm:max-w-4xl p-0 overflow-hidden gap-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          {selectedMemory && (
            <div className="flex flex-col">
              <div className="bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center">
                <img
                  src={selectedMemory.image}
                  alt={selectedMemory.title}
                  className="block max-h-[78vh] w-auto max-w-full object-contain"
                />
              </div>
              <DialogHeader className="px-5 py-4 border-t border-zinc-200 dark:border-zinc-800 text-left space-y-1">
                <DialogTitle className="text-base sm:text-lg">{selectedMemory.title}</DialogTitle>
                <DialogDescription className="text-xs sm:text-sm">{selectedMemory.date}</DialogDescription>
              </DialogHeader>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}