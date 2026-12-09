/** Authentication provider used to create the account. */
export type AuthProvider = "local" | "google" | "facebook" | "apple";

/** The kind of marketplace participant a user signs up as. */
export type UserType = "BUYER" | "SELLER" | "BOTH";

/** Payload sent to the sign-up endpoint. */
export interface SignUpRequest {
  email: string;
  name: string;
  /**
   * Password for the local (email/password) flow. It is optional because
   * social sign-ups (Google, Facebook, ...) authenticate through the provider
   * and don't carry a password.
   */
  password?: string;
  provider: AuthProvider;
  providerId: string;
  picture?: string;
  userType: UserType;
  phoneNumber?: string;
}

/**
 * Response returned by the backend auth-session endpoint.
 *
 * The backend owns the OAuth configuration (including the Google client id),
 * so the frontend only needs to know whether there is an authenticated session
 * and, optionally, who the current user is.
 */
export interface SessionResponse {
  authenticated: boolean;
  user?: User;
}

/** A user account as returned by the auth service. */
export interface User {
  id: string | number;
  email: string;
  name: string;
  provider: AuthProvider;
  providerId: string;
  picture?: string;
  userType: UserType;
  phoneNumber?: string;
}

/** Response returned by the sign-up endpoint. */
export interface SignUpResponse {
  user: User;
  accessToken?: string;
  refreshToken?: string;
}

/** Payload sent to the sign-in (login) endpoint for the local flow. */
export interface SignInRequest {
  email: string;
  password: string;
}

/**
 * Response returned by the sign-in endpoint.
 *
 * It mirrors {@link SignUpResponse}: the authenticated user plus any issued
 * tokens, so both flows can share the same handling on the client.
 */
export type SignInResponse = SignUpResponse;
