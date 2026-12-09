import Link from "next/link";
import { cookies } from "next/headers";
import CarCard from "./CarCard";
import { CarService } from "@/services/CarService";
import { LOCALE_COOKIE } from "@/i18n/LanguageProvider";
import { defaultLocale, getDictionary, isLocale } from "@/i18n/dictionaries";

const PAGE_SIZE = 6;

export interface CarListingProps {
  brand?: string;
  maxPrice?: string;
  year?: string;
  page?: string;
}

async function getRequestLocale() {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}

function parsePositiveInt(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function buildPageHref(
  criteria: { brand?: string; maxPrice?: string; year?: string },
  page: number,
): string {
  const params = new URLSearchParams();
  if (criteria.brand) params.set("brand", criteria.brand);
  if (criteria.maxPrice) params.set("maxPrice", criteria.maxPrice);
  if (criteria.year) params.set("year", criteria.year);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export default async function CarListing({ brand, maxPrice, year, page }: CarListingProps) {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  const currentPage = parsePositiveInt(page) ?? 1;
  const { cars, total } = await CarService.getCars({
    brand: brand || undefined,
    maxPrice: parsePositiveInt(maxPrice),
    year: parsePositiveInt(year),
    page: currentPage,
    limit: PAGE_SIZE,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const criteria = { brand, maxPrice, year };

  return (
    <div>
      <h2 className="mb-8 text-3xl font-bold tracking-tighter sm:text-4xl">
        {t.inventory.title}
      </h2>

      {cars.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-xl text-zinc-500">{t.inventory.empty}</p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <nav className="mt-10 flex items-center justify-center gap-4">
            {currentPage > 1 ? (
              <Link
                href={buildPageHref(criteria, currentPage - 1)}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                {t.inventory.previous}
              </Link>
            ) : (
              <span className="cursor-not-allowed rounded-md border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-400 dark:border-zinc-800">
                {t.inventory.previous}
              </span>
            )}

            <span className="text-sm text-zinc-500">
              {t.inventory.page} {currentPage} / {totalPages}
            </span>

            {currentPage < totalPages ? (
              <Link
                href={buildPageHref(criteria, currentPage + 1)}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                {t.inventory.next}
              </Link>
            ) : (
              <span className="cursor-not-allowed rounded-md border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-400 dark:border-zinc-800">
                {t.inventory.next}
              </span>
            )}
          </nav>
        </>
      )}
    </div>
  );
}
