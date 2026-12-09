import { Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterSection from "@/components/FilterSection";
import CarListing from "@/components/CarListing";
import FeaturedCars from "@/components/FeaturedCars";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

type HomeSearchParams = {
  brand?: string;
  maxPrice?: string;
  year?: string;
  page?: string;
};

function CarGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-80 animate-pulse rounded-xl border bg-zinc-100 dark:bg-zinc-900"
        />
      ))}
    </div>
  );
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<HomeSearchParams>;
}) {
  const { brand, maxPrice, year, page } = await searchParams;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="w-full py-12 md:py-24 bg-white dark:bg-zinc-950">
          <div className="container mx-auto px-4 md:px-6" id="inventory">
            <div className="mb-10">
              <FilterSection brand={brand} maxPrice={maxPrice} year={year} />
            </div>
            <Suspense
              key={`${brand ?? ""}-${maxPrice ?? ""}-${year ?? ""}-${page ?? ""}`}
              fallback={<CarGridSkeleton />}
            >
              <CarListing brand={brand} maxPrice={maxPrice} year={year} page={page} />
            </Suspense>
          </div>
        </section>
        <FeaturedCars />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
}
