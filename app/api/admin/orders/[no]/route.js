import { NextResponse } from "next/server";
import { perbaruiOrder, bacaOrder } from "../../../../../lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const IZIN = ["baru", "dibayar", "diteruskan", "dikirim", "selesai", "retur", "batal"];

// urutan status: tidak boleh mundur melewati tahap yang sudah dilalui
const URUT = { baru: 0, dibayar: 1, diteruskan: 2, dikirim: 3, selesai: 4, retur: 5, batal: 5 };

export async function PATCH(req, ctx) {
  const kunci = req.headers.get("x-admin-key");
  if (!process.env.ADMIN_KEY || kunci !== process.env.ADMIN_KEY) {
    return NextResponse.json({ ok: false, error: "tidak diizinkan" }, { status: 401 });
  }

  const { no } = await ctx.params;
  try {
    const body = await req.json();
    const lama = await bacaOrder(no);
    if (!lama) {
      return NextResponse.json({ ok: false, error: "order tidak ditemukan" }, { status: 404 });
    }

    const patch = {};

    if (body.status) {
      if (!IZIN.includes(body.status)) {
        return NextResponse.json({ ok: false, error: "status tidak valid" }, { status: 400 });
      }
      // jebakan 1: barang tidak boleh dikirim sebelum dana masuk
      if (body.status === "diteruskan" && lama.status === "baru") {
        return NextResponse.json(
          { ok: false, error: "tandai sudah dibayar dulu sebelum diteruskan ke Evermos" },
          { status: 409 }
        );
      }
      // jebakan 2: status dikirim wajib punya resi
      if (body.status === "dikirim" && !(body.resi || lama.resi || "").trim()) {
        return NextResponse.json(
          { ok: false, error: "isi nomor resi dulu sebelum menandai dikirim" },
          { status: 409 }
        );
      }
      // jebakan 3: jangan mundur ke tahap sebelumnya
      if (URUT[body.status] < URUT[lama.status] && !["retur", "batal"].includes(body.status)) {
        return NextResponse.json(
          { ok: false, error: `status tidak boleh mundur dari ${lama.status} ke ${body.status}` },
          { status: 409 }
        );
      }
      patch.status = body.status;
    }

    if (typeof body.resi === "string") patch.resi = body.resi.trim();
    if (typeof body.kurir === "string") patch.kurir = body.kurir.trim();
    if (typeof body.catatanAdmin === "string") patch.catatan_admin = body.catatanAdmin.trim();
    if (typeof body.stokDicek === "boolean") {
      patch.stok_dicek = body.stokDicek;
      patch.stok_dicek_pada = body.stokDicek ? new Date().toISOString() : null;
    }

    // jebakan 4: ongkir per paket, bukan satu angka untuk semua kota
    if (body.ongkirPaket && typeof body.ongkirPaket === "object") {
      const paket = Array.isArray(lama.paket) ? lama.paket : [];
      const bersih = {};
      for (const kota of paket) {
        const v = Number(body.ongkirPaket[kota]);
        if (Number.isFinite(v) && v >= 0) bersih[kota] = Math.round(v);
      }
      patch.ongkir_paket = bersih;
      patch.ongkir = Object.values(bersih).reduce((a, b) => a + b, 0);
      patch.total = (lama.subtotal || 0) + patch.ongkir;
    } else if (typeof body.ongkir === "number") {
      patch.ongkir = Math.max(0, Math.round(body.ongkir));
      patch.total = (lama.subtotal || 0) + patch.ongkir;
    }

    if (Object.keys(patch).length === 0) {
      return NextResponse.json({ ok: false, error: "tidak ada perubahan" }, { status: 400 });
    }

    const hasil = await perbaruiOrder(no, patch);
    return NextResponse.json({ ok: true, order: hasil });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}
