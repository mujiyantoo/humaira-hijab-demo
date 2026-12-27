import { NextResponse } from "next/server";
import { nomorOrder, simpanOrder, kirimTelegram } from "../../../lib/orders";
import { getProduct, formatRupiah } from "../../../lib/data";

export const runtime = "nodejs";

function rupiah(n) {
  return "Rp" + Number(n || 0).toLocaleString("id-ID");
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { items = [], pembeli = {}, catatan = "" } = body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ ok: false, error: "keranjang kosong" }, { status: 400 });
    }
    const wajib = ["nama", "hp", "alamat", "provinsi", "kota", "kecamatan", "kodepos"];
    for (const k of wajib) {
      if (!String(pembeli[k] || "").trim()) {
        return NextResponse.json({ ok: false, error: `kolom ${k} wajib diisi` }, { status: 400 });
      }
    }

    // validasi harga dari katalog, jangan percaya harga dari klien
    const baris = [];
    for (const it of items) {
      const p = getProduct(it.id);
      if (!p) {
        return NextResponse.json({ ok: false, error: `produk ${it.id} tidak ada` }, { status: 400 });
      }
      const qty = Math.max(1, Math.min(20, Number(it.qty) || 1));
      baris.push({
        id: p.id,
        nama: p.name,
        warna: String(it.color || p.colors?.[0] || ""),
        ukuran: String(it.size || p.sizes?.[0] || ""),
        qty,
        harga: p.price,
        jumlah: p.price * qty,
        asal: p.origin?.city || "",
        gambar: p.colorImages?.[it.color] || p.image || "",
      });
    }

    const subtotal = baris.reduce((a, b) => a + b.jumlah, 0);
    const kota = [...new Set(baris.map((b) => b.asal).filter(Boolean))];

    const order = {
      order_no: nomorOrder(),
      status: "baru",
      dibuat: new Date().toISOString(),
      pembeli: {
        nama: String(pembeli.nama).trim(),
        hp: String(pembeli.hp).trim(),
        email: String(pembeli.email || "").trim(),
        alamat: String(pembeli.alamat).trim(),
        provinsi: String(pembeli.provinsi).trim(),
        kota: String(pembeli.kota).trim(),
        kecamatan: String(pembeli.kecamatan).trim(),
        kodepos: String(pembeli.kodepos).trim(),
        catatan: String(pembeli.catatan || "").trim(),
      },
      item: baris,
      subtotal,
      ongkir: 0,
      total: subtotal,
      paket: kota,
      catatan,
    };

    await simpanOrder(order);

    const teks = [
      `<b>Order baru ${order.order_no}</b>`,
      "",
      `<b>${order.pembeli.nama}</b> · ${order.pembeli.hp}`,
      `${order.pembeli.alamat}`,
      `${order.pembeli.kecamatan}, ${order.pembeli.kota}, ${order.pembeli.provinsi} ${order.pembeli.kodepos}`,
      "",
      ...baris.map((b) => `• ${b.nama}\n   ${b.warna} / ${b.ukuran} × ${b.qty} = ${rupiah(b.jumlah)}`),
      "",
      `Subtotal: <b>${rupiah(subtotal)}</b>`,
      kota.length > 1 ? `Kirim dari ${kota.length} kota: ${kota.join(", ")}` : kota.length === 1 ? `Kirim dari ${kota[0]}` : "",
      order.pembeli.catatan ? `Catatan: ${order.pembeli.catatan}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const tg = await kirimTelegram(teks).catch(() => ({ ok: false }));

    return NextResponse.json({ ok: true, order_no: order.order_no, telegram: tg.ok });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}
