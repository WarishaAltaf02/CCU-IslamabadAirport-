import type { NextConfig } from "next";

/**
 * PolyX sign-in is required. Without these the app would either serve its
 * pages unauthenticated or fail on the first sign-in, so `next dev`,
 * `next build` and `next start` refuse to run instead. See README, "Sign-in (PolyX)".
 */
const REQUIRED_POLYX_ENV = [
  "NEXT_PUBLIC_POLYX_PUBLISHABLE_KEY",
  "NEXT_PUBLIC_POLYX_SIGN_IN_URL",
  "POLYX_BASE_URL",
  "POLYX_SESSION_SECRET",
] as const;

const missingPolyxEnv = REQUIRED_POLYX_ENV.filter((name) => !process.env[name]?.trim());
if (missingPolyxEnv.length > 0) {
  throw new Error(
    `PolyX sign-in is not configured: missing ${missingPolyxEnv.join(", ")}. ` +
      "Set them in .env.local (or the Vercel project settings); see .env.example and the README.",
  );
}
if ((process.env.POLYX_SESSION_SECRET ?? "").trim().length < 32) {
  throw new Error("POLYX_SESSION_SECRET must be at least 32 characters (generate one with `openssl rand -hex 32`).");
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
