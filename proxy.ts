import { proxy as sessionGate } from "@poly-x/next/proxy";

/**
 * Session gate (Next 16 `proxy.ts`). Every page except the `/` landing page
 * requires a PolyX session; a signed-out visitor is redirected to
 * `/api/polyx/signin`, which sends them to the PolyX hosted sign-in page.
 *
 * This only checks that the sealed session cookie is present. The API routes
 * are excluded by the matcher and verify the session themselves with `auth()`,
 * answering 401 when there is none.
 */
export default sessionGate({
  protectedRoutes: [/^\/.+/],
  publicOrigin: process.env.POLYX_PUBLIC_ORIGIN,
  trustForwardedOrigin: process.env.POLYX_TRUST_FORWARDED_ORIGIN === "true",
});

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\.).*)"],
};
