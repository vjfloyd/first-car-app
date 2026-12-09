import {
  SessionResponse,
  SignInRequest,
  SignInResponse,
  SignUpRequest,
  SignUpResponse,
  UserType,
} from "@/types/auth";

/**
 * Base URL for the authentication REST API.
 *
 * Defaults to the local cards-service instance used in development and can be
 * overridden with the NEXT_PUBLIC_AUTH_API_URL environment variable so it's
 * easy to point at a different backend.
 */
const AUTH_API_URL =
  process.env.NEXT_PUBLIC_AUTH_API_URL ||
  "http://localhost:3000/cards-service/v1/auth";

/**
 * Base URL for the backend auth-session service that owns the social OAuth
 * flows (Google, ...). The Google client id lives on the backend, so the
 * frontend only ever redirects the user to `${AUTH_SESSION_URL}/google` and
 * reads the resulting session from `${AUTH_SESSION_URL}/session`.
 *
 * Override it with NEXT_PUBLIC_AUTH_SESSION_URL when pointing at another host.
 */
const AUTH_SESSION_URL =
  process.env.NEXT_PUBLIC_AUTH_SESSION_URL || "http://localhost:4002/auth";

/** Error thrown when an auth request fails, carrying the HTTP status. */
export class AuthError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

/** Try to extract a human-readable error message from a failed response. */
async function extractErrorMessage(
  response: Response,
): Promise<string> {
  try {
    const data = await response.json();
    if (typeof data?.message === "string") return data.message;
    if (Array.isArray(data?.message)) return data.message.join(", ");
    if (typeof data?.error === "string") return data.error;
  } catch {
    // Ignore JSON parsing errors and fall back to the status text.
  }
  return `${response.status} ${response.statusText}`;
}

export class AuthService {
  /**
   * Registers a new user account.
   *
   * Sends the provided credentials to the sign-up endpoint and returns the
   * created user (and any issued tokens). Throws an {@link AuthError} when the
   * request fails so callers can surface the backend message to the user.
   */
  static async signUp(
    payload: SignUpRequest,
    options: RequestInit = {},
  ): Promise<SignUpResponse> {
    const response = await fetch(`${AUTH_API_URL}/sign-up`, {
      ...options,
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options.headers,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new AuthError(await extractErrorMessage(response), response.status);
    }

    return response.json();
  }

  /**
   * Signs an existing user in with the local email/password flow.
   *
   * Uses the same auth service as {@link signUp} (posts to `/sign-in`) and
   * returns the authenticated user and any issued tokens. Credentials are
   * included so the backend can set its session cookie. Throws an
   * {@link AuthError} when the request fails so callers can surface the message.
   */
  static async signIn(
    payload: SignInRequest,
    options: RequestInit = {},
  ): Promise<SignInResponse> {
    const response = await fetch(`${AUTH_API_URL}/sign-in`, {
      ...options,
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options.headers,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new AuthError(await extractErrorMessage(response), response.status);
    }

    return response.json();
  }

  /**
   * Builds the URL of the backend endpoint that starts the Google OAuth flow.
   *
   * The backend holds the Google client id and redirects the browser to
   * Google's consent screen, so no client id is ever exposed to the frontend.
   * The optional `userType` is forwarded so the backend can create the account
   * with the right role once the OAuth flow completes.
   */
  static getGoogleAuthUrl(userType?: UserType): string {
    const base = `${AUTH_SESSION_URL}/google`;
    if (!userType) return base;
    const params = new URLSearchParams({ userType });
    return `${base}?${params.toString()}`;
  }

  /**
   * Builds the URL of the backend endpoint that ends the current session.
   *
   * The backend clears the session cookie it owns and redirects the browser
   * back, so the sign-out is handled server-side just like the OAuth flow.
   */
  static getLogoutUrl(): string {
    return `${AUTH_SESSION_URL}/logout`;
  }

  /**
   * Reads the current authentication session from the backend.
   *
   * Credentials (cookies) are included so the session set by the backend after
   * the OAuth redirect is sent along. Returns an unauthenticated session when
   * the request fails rather than throwing, so callers can treat it as "logged
   * out".
   */
  static async getSession(options: RequestInit = {}): Promise<SessionResponse> {
    try {
      const response = await fetch(`${AUTH_SESSION_URL}/session`, {
        ...options,
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
          ...options.headers,
        },
      });

      if (!response.ok) return { authenticated: false };
      return response.json();
    } catch {
      return { authenticated: false };
    }
  }
}
