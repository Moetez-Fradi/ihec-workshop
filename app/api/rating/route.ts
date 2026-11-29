import { isHost } from "@/lib/host";
import { getRatings, persistent, setRating } from "@/lib/store";

export const dynamic = "force-dynamic";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { voter?: unknown; stars?: unknown } | null;
  const { voter, stars } = body ?? {};
  if (typeof voter !== "string" || !/^[\w-]{8,64}$/.test(voter)) return fail("Bad request");
  if (typeof stars !== "number" || !Number.isInteger(stars) || stars < 1 || stars > 5) return fail("Pick 1 to 5 stars");
  try {
    await setRating(voter, { stars, at: new Date().toISOString() });
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return fail("Your rating wasn't saved. Try again.", 503);
  }
}

/** Admin only. */
export async function GET(request: Request) {
  if (!isHost(request.headers.get("x-host-key"))) return fail("Wrong presenter key", 401);
  try {
    return Response.json({ ratings: await getRatings(), persistent }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error(error);
    return fail("Ratings are unavailable right now", 503);
  }
}
