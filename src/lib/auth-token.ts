/**
 * In-memory access token (§E). Kept out of localStorage so JS-readable storage never
 * holds a raw JWT; rebuilt from the refresh cookie on reload. CUSTOMIZE: wire refresh.
 */
let accessToken: string | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
}
