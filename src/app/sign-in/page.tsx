"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuthService } from "@/services/AuthService";
import { useAuth } from "@/auth/AuthProvider";
import { useI18n } from "@/i18n/LanguageProvider";
import { SignInRequest } from "@/types/auth";

export default function SignInPage() {
  const { t } = useI18n();
  const { setUser } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const payload: SignInRequest = {
      email: (formData.get("email") as string).trim(),
      password: formData.get("password") as string,
    };

    try {
      const { user } = await AuthService.signIn(payload);
      // Share the signed-in user with the header right away, then go home.
      setUser(user);
      router.push("/");
    } catch (error) {
      console.error("Failed to sign in:", error);
      setErrorMessage(error instanceof Error ? error.message : t.signIn.error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-white dark:bg-zinc-950">
        <div className="container px-4 py-12 mx-auto max-w-xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              {t.signIn.title}
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {t.signIn.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border p-8 bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 shadow-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">
                  {t.signIn.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t.signIn.emailPlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="password">
                  {t.signIn.password}
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder={t.signIn.passwordPlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                />
              </div>

              {errorMessage && (
                <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-zinc-900 py-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-50"
                >
                  {isSubmitting ? t.signIn.submitting : t.signIn.submit}
                </button>
              </div>

              <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
                {t.signIn.noAccount}{" "}
                <Link
                  href="/sign-up"
                  className="font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                >
                  {t.signIn.signUpLink}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
