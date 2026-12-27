"use client";

import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { formatRupiah } from "../lib/data";

const AWAL = {
  nama: "",
  hp: "",
  email: "",
  alamat: "",
  provinsi: "",
  kota: "",
  kecamatan: "",
  kodepos: "",
  catatan: "",
};

const KELAS_PILIH =
  "mt-1 w-full rounded-lg border border-rona-blush/50 bg-white px-3 py-2 text-sm outline-none focus:border-humaira-rose disabled:bg-petal/40 disabled:text-mauve";

export default function CheckoutForm() {
  const { items, total, count, clear } = useCart();
  const [f, setF] = useState(AWAL);
  const [kirim, setKirim] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState("");

  const [provinsi, setProvinsi] = useState([]);
  const [kotaList, setKotaList] = useState([]);
  const [kecList, setKecList] = useState([]);
  const [provId, setProvId] = useState("");
  const [kotaId, setKotaId] = useState("");
  const [muat, setMuat] = useState("");

  useEffect(() => {
    fetch("/data/wilayah/provinsi.json")
      .then((r) => r.json())
      .then(setProvinsi)
      .catch(() => setProvinsi([]));
  }, []);

  async function pilihProvinsi(e) {
    const id = e.target.value;
    setProvId(id);
    setKotaId("");
    setKotaList([]);
    setKecList([]);
    setF((s) => ({
      ...s,
      provinsi: provinsi.find((p) => p.id === id)?.nama || "",
      kota: "",
      kecamatan: "",
    }));
    if (!id) return;
    setMuat("kota");
    try {
      const r = await fetch(`/data/wilayah/kota/${id}.json`);
      setKotaList(await r.json());
    } catch {
      setKotaList([]);
    } finally {
      setMuat("");
    }
  }

  async function pilihKota(e) {
    const id = e.target.value;
    setKotaId(id);
    setKecList([]);
    setF((s) => ({
      ...s,
      kota: kotaList.find((k) => k.id === id)?.nama || "",
      kecamatan: "",
    }));
    if (!id) return;
    setMuat("kecamatan");
    try {
      const r = await fetch(`/data/wilayah/kecamatan/${id}.json`);
      setKecList(await r.json());
    } catch {
      setKecList([]);
    } finally {
      setMuat("");
    }
  }

  function pilihKecamatan(e) {
    const id = e.target.value;
    setF((s) => ({ ...s, kecamatan: kecList.find((k) => k.id === id)?.nama || "" }));
  }

  const kota = [...new Set(items.map((i) => i.origin?.city).filter(Boolean))];

  function ubah(e) {
    setF({ ...f, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setGalat("");
    setKirim(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, color: i.color, size: i.size, qty: i.qty })),
          pembeli: f,
        }),
      });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || "gagal membuat order");
      setHasil(j);
      clear();
    } catch (err) {
      setGalat(String(err.message || err));
    } finally {
      setKirim(false);
    }
  }

  if (hasil) {
    return (
      <div className="rounded-humaira border border-rona-blush/40 bg-white p-6 text-center">
        <p className="font-display text-xl text-burgundy">Order diterima</p>
        <p className="mt-2 text-sm text-kakao">
          Nomor order <b>{hasil.order_no}</b>
        </p>
        <p className="mt-1 text-xs text-mauve">
          Kami akan mengirim konfirmasi via WhatsApp ke {f.hp}. Simpan nomor order ini.
        </p>
        <a
          href="/belanja"
          className="mt-5 inline-block rounded-full bg-humaira-rose px-6 py-2.5 text-sm font-semibold text-white hover:bg-burgundy"
        >
          Lanjut belanja
        </a>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="rounded-humaira border border-rona-blush/40 bg-white p-6 text-center text-sm text-mauve">
        Keranjang kosong. Tambahkan produk dulu.
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {kota.length > 1 && (
        <div className="rounded-humaira border border-rona-blush/50 bg-petal/60 p-3 text-xs text-burgundy">
          Barang dikirim dari <b>{kota.length} kota</b> ({kota.join(", ")}), jadi ongkir dihitung per paket.
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Nama penerima *</span>
          <input name="nama" value={f.nama} onChange={ubah} required
            className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Nomor WhatsApp *</span>
          <input name="hp" value={f.hp} onChange={ubah} required inputMode="tel" placeholder="08xxxxxxxxxx"
            className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-kakao">Email (opsional)</span>
        <input name="email" value={f.email} onChange={ubah} type="email"
          className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
      </label>

      <label className="block">
        <span className="text-xs font-semibold text-kakao">Alamat lengkap *</span>
        <textarea name="alamat" value={f.alamat} onChange={ubah} required rows={3}
          placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
          className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Provinsi *</span>
          <select
            name="provinsi"
            value={provId}
            onChange={pilihProvinsi}
            required
            className={KELAS_PILIH}
          >
            <option value="">Pilih provinsi</option>
            {provinsi.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Kota/Kabupaten *</span>
          <select
            name="kota"
            value={kotaId}
            onChange={pilihKota}
            required
            disabled={!provId || muat === "kota"}
            className={KELAS_PILIH}
          >
            <option value="">
              {!provId ? "Pilih provinsi dulu" : muat === "kota" ? "Memuat…" : "Pilih kota/kabupaten"}
            </option>
            {kotaList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Kecamatan *</span>
          <select
            name="kecamatan"
            value={kecList.find((k) => k.nama === f.kecamatan)?.id || ""}
            onChange={pilihKecamatan}
            required
            disabled={!kotaId || muat === "kecamatan"}
            className={KELAS_PILIH}
          >
            <option value="">
              {!kotaId ? "Pilih kota dulu" : muat === "kecamatan" ? "Memuat…" : "Pilih kecamatan"}
            </option>
            {kecList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-kakao">Kode pos *</span>
          <input name="kodepos" value={f.kodepos} onChange={ubah} required inputMode="numeric"
            placeholder="5 digit"
            className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-kakao">Catatan (opsional)</span>
        <input name="catatan" value={f.catatan} onChange={ubah} placeholder="Warna alternatif, permintaan khusus"
          className="mt-1 w-full rounded-lg border border-rona-blush/50 px-3 py-2 text-sm outline-none focus:border-humaira-rose" />
      </label>

      <div className="rounded-humaira border border-rona-blush/40 bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-mauve">Total barang ({count} item)</span>
          <span className="font-display text-lg text-burgundy">{formatRupiah(total)}</span>
        </div>
        <p className="mt-1 text-[11px] text-mauve">
          Ongkir dikonfirmasi via WhatsApp setelah alamat diperiksa.
        </p>
      </div>

      {galat && <p className="text-sm text-humaira-rose">{galat}</p>}

      <button
        type="submit"
        disabled={kirim}
        className="w-full rounded-full bg-humaira-rose px-6 py-3 text-sm font-semibold text-white transition hover:bg-burgundy disabled:opacity-60"
      >
        {kirim ? "Mengirim order…" : "Kirim order"}
      </button>
    </form>
  );
}
