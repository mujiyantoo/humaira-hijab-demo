"use client";

import { useState } from "react";
import { formatRupiah } from "../lib/data";

const STATUS = [
  ["baru", "Baru"],
  ["dibayar", "Dibayar"],
  ["diteruskan", "Diteruskan"],
  ["dikirim", "Dikirim"],
  ["selesai", "Selesai"],
  ["retur", "Retur"],
  ["batal", "Batal"],
];

const WARNA = {
  baru: "bg-petal text-burgundy",
  dibayar: "bg-emerald-100 text-emerald-800",
  diteruskan: "bg-amber-100 text-amber-800",
  dikirim: "bg-blue-100 text-blue-800",
  selesai: "bg-green-100 text-green-800",
  retur: "bg-orange-100 text-orange-800",
  batal: "bg-gray-200 text-gray-700",
};

export default function AdminOrders() {
  const [kunci, setKunci] = useState("");
  const [orders, setOrders] = useState(null);
  const [galat, setGalat] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [terbuka, setTerbuka] = useState(null);

  async function muat() {
    setSibuk(true);
    setGalat("");
    try {
      const res = await fetch("/api/admin/orders", { headers: { "x-admin-key": kunci } });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || "gagal memuat");
      setOrders(j.orders);
    } catch (e) {
      setGalat(String(e.message || e));
      setOrders(null);
    } finally {
      setSibuk(false);
    }
  }

  async function ubah(no, patch) {
    setSibuk(true);
    setGalat("");
    try {
      const res = await fetch(`/api/admin/orders/${no}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-key": kunci },
        body: JSON.stringify(patch),
      });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || "gagal menyimpan");
      setOrders((prev) => prev.map((o) => (o.order_no === no ? j.order : o)));
    } catch (e) {
      setGalat(String(e.message || e));
    } finally {
      setSibuk(false);
    }
  }

  if (!orders) {
    return (
      <div className="mx-auto max-w-md">
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Kunci admin</span>
          <input
            type="password"
            value={kunci}
            onChange={(e) => setKunci(e.target.value)}
            className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose"
          />
        </label>
        <button
          onClick={muat}
          disabled={sibuk || !kunci}
          className="mt-3 w-full rounded-full bg-humaira-rose px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {sibuk ? "Memuat…" : "Buka daftar order"}
        </button>
        {galat && <p className="mt-3 text-sm text-humaira-rose">{galat}</p>}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-mauve">{orders.length} order</p>
        <button onClick={muat} className="text-xs text-mauve underline hover:text-humaira-rose">
          Muat ulang
        </button>
      </div>

      {galat && (
        <p className="mt-3 rounded-lg bg-humaira-rose/10 px-3 py-2 text-xs text-humaira-rose">{galat}</p>
      )}

      <ul className="mt-4 space-y-3">
        {orders.map((o) => {
          const buka = terbuka === o.order_no;
          const paket = Array.isArray(o.paket) ? o.paket : [];
          const ongkirPaket = o.ongkir_paket || {};
          return (
            <li key={o.order_no} className="rounded-humaira border border-rona-blush/40 bg-white">
              <button
                onClick={() => setTerbuka(buka ? null : o.order_no)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-kakao">{o.order_no}</p>
                  <p className="truncate text-xs text-mauve">
                    {o.pembeli?.nama} · {o.pembeli?.kota} · {o.item?.length} item
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${WARNA[o.status] || "bg-petal"}`}>
                    {STATUS.find((s) => s[0] === o.status)?.[1] || o.status}
                  </span>
                  <span className="text-sm font-semibold text-humaira-rose">{formatRupiah(o.total)}</span>
                </div>
              </button>

              {buka && (
                <div className="border-t border-rona-blush/30 px-4 py-3 text-sm">
                  <p className="text-xs font-semibold text-kakao">Penerima</p>
                  <p className="mt-1 text-xs text-mauve">
                    {o.pembeli?.nama} · {o.pembeli?.hp}
                  </p>
                  <p className="text-xs text-mauve">
                    {o.pembeli?.alamat}, {o.pembeli?.kecamatan}, {o.pembeli?.kota}
                    {o.pembeli?.provinsi ? `, ${o.pembeli.provinsi}` : ""} {o.pembeli?.kodepos}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-kakao">Item</p>
                  <ul className="mt-1 space-y-1">
                    {o.item?.map((b, i) => (
                      <li key={i} className="text-xs text-mauve">
                        {b.nama} — {b.warna} / {b.ukuran} × {b.qty} = {formatRupiah(b.jumlah)}
                      </li>
                    ))}
                  </ul>

                  <label className="mt-3 flex items-center gap-2 text-xs text-kakao">
                    <input
                      type="checkbox"
                      defaultChecked={!!o.stok_dicek}
                      onChange={(e) => ubah(o.order_no, { stokDicek: e.target.checked })}
                      className="h-4 w-4 accent-humaira-rose"
                    />
                    Stok sudah dicek di Evermos
                  </label>

                  {paket.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-kakao">
                        Ongkir per paket {paket.length > 1 && `(${paket.length} kota)`}
                      </p>
                      <div className="mt-1 space-y-1.5">
                        {paket.map((kota) => (
                          <div key={kota} className="flex items-center justify-between gap-2">
                            <span className="text-xs text-mauve">{kota}</span>
                            <input
                              type="number"
                              min="0"
                              defaultValue={ongkirPaket[kota] ?? ""}
                              placeholder="0"
                              onBlur={(e) => {
                                const v = Number(e.target.value || 0);
                                if (v === (ongkirPaket[kota] ?? 0)) return;
                                ubah(o.order_no, { ongkirPaket: { ...ongkirPaket, [kota]: v } });
                              }}
                              className="w-28 rounded border border-rona-blush/50 px-2 py-1 text-right text-xs"
                            />
                          </div>
                        ))}
                      </div>
                      <p className="mt-1 text-[11px] text-mauve">
                        Total ongkir: {formatRupiah(o.ongkir || 0)}
                      </p>
                    </div>
                  )}

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[11px] text-mauve">Kurir</span>
                      <input
                        defaultValue={o.kurir || ""}
                        onBlur={(e) => e.target.value !== (o.kurir || "") && ubah(o.order_no, { kurir: e.target.value })}
                        className="mt-0.5 w-full rounded border border-rona-blush/50 px-2 py-1 text-xs"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] text-mauve">Nomor resi</span>
                      <input
                        defaultValue={o.resi || ""}
                        onBlur={(e) => e.target.value !== (o.resi || "") && ubah(o.order_no, { resi: e.target.value })}
                        className="mt-0.5 w-full rounded border border-rona-blush/50 px-2 py-1 text-xs"
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {STATUS.map(([k, label]) => (
                      <button
                        key={k}
                        onClick={() => ubah(o.order_no, { status: k })}
                        disabled={sibuk || o.status === k}
                        className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                          o.status === k
                            ? "bg-humaira-rose text-white"
                            : "border border-rona-blush/50 text-kakao hover:border-humaira-rose"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {orders.length === 0 && <p className="mt-6 text-center text-sm text-mauve">Belum ada order.</p>}
    </div>
  );
}
