import { NextResponse } from "next/server";
import { daftarOrder } from "../../../../lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  const kunci = req.headers.get("x-admin-key") || new URL(req.url).searchParams.get("key");
  if (!process.env.ADMIN_KEY || kunci !== process.env.ADMIN_KEY) {
    return NextResponse.json({ ok: false, error: "tidak diizinkan" }, { status: 401 });
  }
  try {
    const orders = await daftarOrder(80);
    return NextResponse.json({ ok: true, jumlah: orders.length, orders });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}
