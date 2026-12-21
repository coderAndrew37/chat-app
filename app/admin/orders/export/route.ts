import { NextResponse } from "next/server";
import { exportOrdersCSV } from "@/lib/admin/orders";
import { requireAdmin } from "@/lib/admin/guard";

export async function GET(req: Request) {
  await requireAdmin();
  const sp = new URL(req.url).searchParams;
  const csv = await exportOrdersCSV({
    status: sp.get("status") ?? undefined,
    country: sp.get("country") ?? undefined,
    product: sp.get("product") ?? undefined,
    from: sp.get("from") ?? undefined,
    to: sp.get("to") ?? undefined,
  });
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="orders-${Date.now()}.csv"`,
    },
  });
}
