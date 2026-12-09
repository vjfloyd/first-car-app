"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleSignUpButton from "@/components/GoogleSignUpButton";
import { AuthService } from "@/services/AuthService";
import { useAuth } from "@/auth/AuthProvider";
import { useI18n } from "@/i18n/LanguageProvider";
import { SignUpRequest, UserType } from "@/types/auth";

/** Build a stable, local providerId from the user's name. */
function buildProviderId(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${slug || "user"}-local`;
}

export default function SignUpPage() {
  const { t } = useI18n();
  const { setUser } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [userType, setUserType] = useState<UserType>("BOTH");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const name = (formData.get("name") as string).trim();
    const picture = (formData.get("picture") as string).trim();
    const phoneNumber = (formData.get("phoneNumber") as string).trim();

    const payload: SignUpRequest = {
      email: (formData.get("email") as string).trim(),
      name,
      password: formData.get("password") as string,
      provider: "local",
      providerId: buildProviderId(name),
      userType,
      ...(picture ? { picture } : {}),
      ...(phoneNumber ? { phoneNumber } : {}),
    };

    try {
      const { user } = await AuthService.signUp(payload);
      // Update the shared auth state so the header reflects the signed-in user
      // immediately, then send the user to the main page.
      setUser(user);
      router.push("/");
    } catch (error) {
      console.error("Failed to sign up:", error);
      setErrorMessage(error instanceof Error ? error.message : t.signUp.error);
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
              {t.signUp.title}
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {t.signUp.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border p-8 bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 shadow-sm">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="userType">
                  {t.signUp.userType}
                </label>
                <select
                  id="userType"
                  name="userType"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value as UserType)}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                >
                  <option value="BUYER">{t.signUp.userTypeBuyer}</option>
                  <option value="SELLER">{t.signUp.userTypeSeller}</option>
                  <option value="BOTH">{t.signUp.userTypeBoth}</option>
                </select>
              </div>

              <GoogleSignUpButton userType={userType} />
            </div>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t.signUp.orDivider}
              </span>
              <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="name">
                  {t.signUp.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={t.signUp.namePlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">
                  {t.signUp.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t.signUp.emailPlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="password">
                  {t.signUp.password}
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  placeholder={t.signUp.passwordPlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="phoneNumber">
                  {t.signUp.phoneNumber}
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder={t.signUp.phoneNumberPlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="picture">
                  {t.signUp.picture}
                </label>
                <input
                  id="picture"
                  name="picture"
                  type="url"
                  placeholder={t.signUp.picturePlaceholder}
                  className="w-full rounded-md border p-2 text-sm dark:bg-zinc-950 dark:border-zinc-800"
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
                  {isSubmitting ? t.signUp.submitting : t.signUp.submit}
                </button>
              </div>

              <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
                {t.signUp.haveAccount}{" "}
                <Link
                  href="/sign-in"
                  className="font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                >
                  {t.signUp.signInLink}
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
