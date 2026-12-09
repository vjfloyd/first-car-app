"use client";

import { AuthService } from "@/services/AuthService";
import { useI18n } from "@/i18n/LanguageProvider";
import { UserType } from "@/types/auth";

interface GoogleSignUpButtonProps {
  /**
   * The role the user is signing up as. Forwarded to the backend so the
   * account is created with the right type once the OAuth flow completes.
   */
  userType: UserType;
}

/**
 * Starts the Google sign-up by redirecting the browser to the backend OAuth
 * endpoint. The Google client id lives entirely on the backend, so it's never
 * exposed to the frontend — the browser only follows the backend redirect to
 * Google's consent screen and back.
 */
export default function GoogleSignUpButton({
  userType,
}: GoogleSignUpButtonProps) {
  const { t } = useI18n();

  const handleClick = () => {
    window.location.href = AuthService.getGoogleAuthUrl(userType);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-3 rounded-md border border-zinc-300 bg-white py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 18 18"
      >
        <path
          fill="#4285F4"
          d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
        />
        <path
          fill="#34A853"
          d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
        />
        <path
          fill="#FBBC05"
          d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
        />
        <path
          fill="#EA4335"
          d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
        />
      </svg>
      {t.signUp.googleButton}
    </button>
  );
}
