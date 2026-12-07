import { createPolyXHandler } from "@poly-x/next/server";

export const { GET, POST } = createPolyXHandler({ afterSignInPath: "/dashboard" });
