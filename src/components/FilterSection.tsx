"use client";

import Form from "next/form";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/i18n/LanguageProvider";

interface FilterSectionProps {
  brand?: string;
  maxPrice?: string;
  year?: string;
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-zinc-900 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

export default function FilterSection({ brand, maxPrice, year }: FilterSectionProps) {
  const { t } = useI18n();

  return (
    <div className="w-full rounded-xl border bg-zinc-50 p-4 dark:bg-zinc-900 md:p-6">
      <h2 className="mb-4 text-xl font-bold">{t.filters.title}</h2>
      <Form action="" className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="flex flex-col space-y-2">
            <label htmlFor="brand" className="text-sm font-medium">
              {t.filters.brand}
            </label>
            <input
              id="brand"
              name="brand"
              type="text"
              defaultValue={brand ?? ""}
              placeholder={t.filters.brandPlaceholder}
              className="rounded-md border border-zinc-200 bg-white p-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="maxPrice" className="text-sm font-medium">
              {t.filters.maxPrice}
            </label>
            <input
              id="maxPrice"
              name="maxPrice"
              type="number"
              defaultValue={maxPrice ?? ""}
              placeholder={t.filters.maxPricePlaceholder}
              className="rounded-md border border-zinc-200 bg-white p-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="year" className="text-sm font-medium">
              {t.filters.year}
            </label>
            <input
              id="year"
              name="year"
              type="number"
              defaultValue={year ?? ""}
              placeholder={t.filters.yearPlaceholder}
              className="rounded-md border border-zinc-200 bg-white p-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <SubmitButton label={t.hero.searchButton} pendingLabel={t.featured.loading} />
          <Link
            href="/"
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {t.filters.clear}
          </Link>
        </div>
      </Form>
    </div>
  );
}
