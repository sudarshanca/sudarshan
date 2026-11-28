import { PORTFOLIO_ASSETS } from "@/lib/portfolio-assets";

// SVG <use> resolves the remote sprite through this same-origin route.
export async function GET() {
  try {
    const sprite = await fetch(PORTFOLIO_ASSETS.technologyIcons, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (sprite.ok && sprite.headers.get("content-type")?.startsWith("image/svg+xml")) {
      return new Response(sprite.body, {
        headers: {
          "Content-Type": "image/svg+xml",
          "Content-Security-Policy": "script-src 'none'; object-src 'none'",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  } catch (error) {
    console.error("Unable to load the ImageKit technology sprite", error);
  }

  return new Response(null, { status: 502 });
}
