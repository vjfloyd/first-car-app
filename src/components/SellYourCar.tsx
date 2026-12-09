"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";

export const SELL_YOUR_CAR_ID = "sell-your-car";

export default function SellYourCar() {
  const { t } = useI18n();

  const steps = [
    { title: t.hero.sellCard.step1Title, desc: t.hero.sellCard.step1Desc },
    { title: t.hero.sellCard.step2Title, desc: t.hero.sellCard.step2Desc },
    { title: t.hero.sellCard.step3Title, desc: t.hero.sellCard.step3Desc },
  ];

  return (
    <div
      id={SELL_YOUR_CAR_ID}
      className="mx-auto w-full max-w-md scroll-mt-24 lg:mx-0"
    >
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-2xl backdrop-blur md:p-8">
        <h2 className="text-lg font-semibold text-white">
          {t.hero.sellCard.title}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          {t.hero.sellCard.subtitle}
        </p>

        <ol className="mt-6 space-y-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-medium text-white">{step.title}</p>
                <p className="text-sm text-zinc-400">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href="/sell"
          className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-white px-8 text-sm font-medium text-zinc-950 shadow transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300"
        >
          {t.hero.sellCard.cta}
        </Link>
      </div>
    </div>
  );
}
