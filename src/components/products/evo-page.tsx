"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, FolderOpen, KeyRound, MessageSquare, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";



const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    icon: MessageSquare,
    title: "Talk it through",
    detail: "Ask in plain language. Evo answers with models installed on your Mac.",
  },
  {
    icon: FolderOpen,
    title: "Work in the project",
    detail: "Open a folder, review the suggested edits, and accept what looks right.",
  },
  {
    icon: Shield,
    title: "Stay in control",
    detail: "No account to create. Your chats and files stay on your computer.",
  },
] as const;

export function EvoPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-full flex-col overflow-x-hidden bg-[#0c1012] text-[#e8eef0]">
      <div className="site-grain opacity-[0.05] mix-blend-soft-light" aria-hidden />

      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/8 bg-[#0c1012]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:h-16 sm:px-8">
          <Link
            href="/#lab"
            className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Lab
          </Link>
          <Link href="/" className="transition hover:opacity-80">
            <Logo
              className="gap-2"
              markClassName="size-7 sm:size-8"
              inverted
            />
          </Link>
        </div>
      </nav>

      <header className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-14 sm:pt-16">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(70% 55% at 50% 35%, rgba(30, 90, 95, 0.35), transparent 58%), radial-gradient(45% 40% at 70% 70%, rgba(212, 160, 48, 0.12), transparent 55%), linear-gradient(180deg, #0c1012 0%, #101618 48%, #0c1012 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(232,238,240,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,238,240,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 70% 55% at 50% 40%, black, transparent)",
          }}
          aria-hidden
        />

        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-16 text-center sm:px-8 sm:py-24">
          <motion.div
            className="relative"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.div
              className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem]"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,160,48,0.28) 0%, transparent 68%)",
                filter: "blur(28px)",
              }}
              aria-hidden
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.45, 0.85, 0.45], scale: [0.95, 1.05, 0.95] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <Image
              src="/products/evo-logo.png"
              alt="Evo"
              width={160}
              height={160}
              priority
              className="size-28 rounded-[1.65rem] object-cover shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:size-40 sm:rounded-[2rem]"
            />
          </motion.div>

          <motion.h1
            className="mt-8 font-[family-name:var(--font-display)] text-[clamp(3rem,10vw,5.5rem)] font-semibold leading-none tracking-tight text-white"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease }}
          >
            Evo
          </motion.h1>

          <motion.p
            className="mt-5 max-w-md text-base leading-relaxed text-white/60 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease }}
          >
            Meet the coding partner that lives on your Mac.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease }}
          >
            <span className="inline-flex h-11 items-center rounded-md bg-[#1ec8b0]/12 px-4 text-sm font-medium tracking-wide text-[#1ec8b0] ring-1 ring-[#1ec8b0]/35">
              In development
            </span>
            <Button
              nativeButton={false}
              render={<a href="#pricing" />}
              variant="outline"
              size="lg"
              className="h-11 rounded-md border-white/20 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"
            >
              See pricing
            </Button>
          </motion.div>
        </div>
      </header>

      <section
        id="features"
        className="relative border-t border-white/8"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-xs font-medium tracking-[0.3em] text-[#1ec8b0] uppercase">
              How it works
            </p>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-tight text-white">
              Chat. Open a folder. Keep moving.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/55">
              Evo helps you think through code, edit a project, and see what
              each reply uses.
            </p>
          </motion.div>

          <ul className="mt-16 grid gap-0 border-t border-white/10 sm:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.li
                  key={feature.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease,
                  }}
                  className={cn(
                    "border-white/10 py-8 sm:px-6 sm:py-10",
                    index > 0 && "border-t sm:border-t-0 sm:border-l",
                  )}
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#1ec8b0]/12 text-[#1ec8b0] ring-1 ring-[#1ec8b0]/25">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {feature.detail}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="pricing" className="relative border-t border-white/8">
        <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-xs font-medium tracking-[0.3em] text-[#1ec8b0] uppercase">
              Pricing
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease }}
            className="mt-8 border-t border-white/10 pt-8"
          >
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
              <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white">
                $99
              </p>
              <p className="pb-1 text-sm leading-relaxed text-white/55">
                Next one free updates
              </p>
              <form
                action="/api/products/evo/paypal/create"
                method="post"
                target="_blank"
              >
                <Button
                  type="submit"
                  size="lg"
                  className="h-11 rounded-md bg-[#1ec8b0] px-5 text-[#0c1012] hover:bg-[#1ec8b0]/90"
                >
                  Get now
                </Button>
              </form>
            </div>
            <div className="mt-6 flex gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1ec8b0]/12 text-[#1ec8b0] ring-1 ring-[#1ec8b0]/25">
                <KeyRound className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  Just the key
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
                  After you pay, the serial lands in your inbox. Paste it into
                  Evo and you are in. Save the email. You will want that key when
                  the next version comes out.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/8">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 70% at 50% 100%, rgba(212,160,48,0.14), transparent 55%), linear-gradient(180deg, #0a0c0e 0%, #0c1012 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-xs font-medium tracking-[0.3em] text-[#d4a030] uppercase">
              Made for real work
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-tight text-white">
              Keep coding when the Wi-Fi drops.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
              Evo runs on your Mac with local models, so a quiet afternoon, a
              flight, or a weak connection does not stop the session.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative border-t border-white/8">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 50% 0%, rgba(30,90,95,0.22), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-xs font-medium tracking-[0.3em] text-[#d4a030] uppercase">
              Evo
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-tight text-white">
              A calmer way to code with AI.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/55">
              A product of UgnAI Labs Co.
            </p>
            <div className="mt-10">
              <Button
                nativeButton={false}
                render={<a href="/#lab" />}
                variant="outline"
                size="lg"
                className="h-11 rounded-md border-white/20 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft data-icon="inline-start" className="size-3.5" />
                Back to the lab
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="mt-auto border-t border-white/8 py-10 text-center">
        <p className="text-xs text-white/40">
          ©2026 UgnAI Labs Co. · Evo
        </p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-white/45">
          <Link href="/products/evo/privacy" className="transition hover:text-white">
            Privacy
          </Link>
          <Link href="/products/evo/terms" className="transition hover:text-white">
            Terms
          </Link>
          <a
            href="mailto:kendantinio@gmail.com"
            className="transition hover:text-white"
          >
            kendantinio@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
}
