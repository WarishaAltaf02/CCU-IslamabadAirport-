import { NextRequest } from "next/server";

export const runtime = "nodejs";
// Videos are large — never statically cache the handler itself.
export const dynamic = "force-dynamic";

// Streams a private Azure Blob (live-monitoring video) to the browser without
// exposing the SAS token to the client. The container SAS URL is read from the
// server-only env var AZURE_BLOB_SAS_URL (see .env.local). Range requests are
// forwarded so the <video> element can seek/stream.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;

  // Allow only plain video filenames — no path traversal / query injection.
  if (!/^[\w-]+\.(mp4|webm|mov)$/i.test(name)) {
    return new Response("Not found", { status: 404 });
  }

  const sasUrl = process.env.AZURE_BLOB_SAS_URL;
  if (!sasUrl) {
    return new Response("AZURE_BLOB_SAS_URL is not configured", { status: 500 });
  }

  const [base, query] = sasUrl.split("?");
  const blobUrl = `${base}/${name}${query ? `?${query}` : ""}`;

  const range = request.headers.get("range");
  const upstream = await fetch(blobUrl, {
    headers: range ? { Range: range } : {},
    cache: "no-store",
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response(`Upstream error (${upstream.status})`, { status: upstream.status });
  }

  // Pass through the headers a media player needs for streaming/seeking.
  const headers = new Headers();
  for (const h of ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  if (!headers.has("content-type")) headers.set("content-type", "video/mp4");
  if (!headers.has("accept-ranges")) headers.set("accept-ranges", "bytes");
  // Video content is identical for every viewer and the route has no auth
  // check of its own, so it's safe to let Vercel's edge network cache it —
  // s-maxage lets the CDN serve repeat views without re-fetching from Azure.
  headers.set("cache-control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");

  return new Response(upstream.body, { status: upstream.status, headers });
}
