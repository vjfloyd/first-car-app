"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AuthService } from "@/services/AuthService";
import { useAuth } from "@/auth/AuthProvider";
import { useI18n } from "@/i18n/LanguageProvider";

/**
 * Account menu rendered in the header.
 *
 * Shows an emoji avatar button that hints at the account state (a happy face
 * when signed in, a neutral face otherwise) and opens a dropdown. The menu
 * adapts to the session: it offers "Sign in"/"Sign up" when logged out and the
 * current user plus "Sign out" when logged in.
 */
export default function UserMenu() {
  const { t } = useI18n();
  // The session lives in the shared auth context so the menu updates as soon as
  // the user signs up or logs in, not only on a full page reload.
  const { user, setUser } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside of it.
  useEffect(() => {
    if (!open) return;
    const handleClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const isLoggedIn = user !== null;

  const handleSignOut = () => {
    // Clear the cached session so a reload doesn't restore the signed-in state,
    // then hand off to the backend to drop its own session cookie.
    setUser(null);
    window.location.href = AuthService.getLogoutUrl();
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.header.account}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-xl transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
      >
        <span aria-hidden="true">{isLoggedIn ? "🙂" : "👤"}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 overflow-hidden rounded-md border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
            {isLoggedIn ? (
              <>
                <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {user?.email}
                </p>
              </>
            ) : (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t.header.loggedOut}
              </p>
            )}
          </div>

          {isLoggedIn ? (
            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              className="block w-full px-4 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {t.header.signOut}
            </button>
          ) : (
            <>
              <Link
                href="/sign-in"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {t.header.signIn}
              </Link>
              <Link
                href="/sign-up"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {t.header.signUp}
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
