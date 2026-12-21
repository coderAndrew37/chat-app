// app/api/admin/orders/[reference]/refund/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { markOrderRefunded } from "@/lib/admin/orders";

async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => store.getAll(), setAll: () => {} } },
  );
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return false;
  const allowed = (process.env.ADMIN_USER_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(user.id);
}

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: { message: "Not found" } },
      { status: 404 },
    );
  }

  const { reference } = await params;
  const res = await markOrderRefunded(reference);
  if (!res.ok) {
    return NextResponse.json(
      { error: { message: res.message } },
      { status: 400 },
    );
  }
  return NextResponse.json({ ok: true });
}
