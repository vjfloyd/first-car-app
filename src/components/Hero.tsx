"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { SELL_YOUR_CAR_ID } from "@/components/SellYourCar";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative w-full overflow-hidden bg-zinc-950 text-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="container relative mx-auto px-4 py-16 md:px-6 md:py-24 lg:py-28">
        <div className="mx-auto mb-14 w-full max-w-4xl text-center md:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            {t.hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-6xl/[1.05]">
            {t.hero.title}
          </h1>

          <p className="mx-auto mt-4 max-w-[620px] text-zinc-400 md:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Jump to the "Sell your car" section */}
          <Link
            href={`/#${SELL_YOUR_CAR_ID}`}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-sm font-medium text-white shadow transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
          >
            <span aria-hidden="true">+</span>
            {t.hero.sellCarButton}
          </Link>
        </div>

        </div>
    </section>
  );
}
