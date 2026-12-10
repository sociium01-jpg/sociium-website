import { buildMergedYouTubePayload } from "../src/utils/youtubeFeedParser.ts";

export async function GET(): Promise<Response> {
  const payload = await buildMergedYouTubePayload();
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
