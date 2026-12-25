import { NextResponse } from "next/server";

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";

const ALLOWED = new Set([
  "chatting-with-foreigners",
  "chat-moderation-account",
  "data-labelling-account",
  "surveys-account",
  "hotel-reviews-account",
  "funza-wazungu-kiswahili",
]);

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  if (!ALLOWED.has(slug)) {
    return NextResponse.redirect(new URL("/tracks", req.url), { status: 302 });
  }

  const target = `${CHECKOUT_BASE}/signup?product=${slug}`;
  return NextResponse.redirect(target, { status: 307 });
}
