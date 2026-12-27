"use client";

import { useState } from "react";

export default function SizeFinder() {
  const [tinggi, setTinggi] = useState("");
  const [berat, setBerat] = useState("");
  const [preferensi, setPreferensi] = useState("pas");
  const [hasil, setHasil] = useState(null);

  function hitung(e) {
    e.preventDefault();
    const t = Number(tinggi);
    const b = Number(berat);
    if (!t || !b) return;

    // Heuristik sederhana berbasis tinggi & berat (cm/kg)
    let size = "M";
    if (t < 150) size = "S";
    else if (t < 158) size = "M";
    else if (t < 165) size = "L";
    else size = "XL";

    if (b >= 75 && size === "S") size = "M";
    if (b >= 85 && size === "M") size = "L";
    if (b >= 95 && size === "L") size = "XL";

    if (preferensi === "longgar") {
      const naik = { S: "M", M: "L", L: "XL", XL: "XXL" };
      size = naik[size] || size;
    }

    setHasil(size);
  }

  return (
    <div className="rounded-humaira border border-rona-blush/40 bg-petal/60 p-5">
      <h3 className="font-display text-lg text-burgundy">Size Finder</h3>
      <p className="mt-1 text-sm text-mauve">
        Isi tinggi dan beratmu, kami sarankan ukuran yang paling pas.
      </p>
      <form onSubmit={hitung} className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm">
          <span className="mb-1 block font-medium">Tinggi (cm)</span>
          <input
            type="number"
            value={tinggi}
            onChange={(e) => setTinggi(e.target.value)}
            placeholder="158"
            className="w-full rounded-lg border border-rona-blush/50 bg-white px-3 py-2 outline-none focus:border-humaira-rose"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Berat (kg)</span>
          <input
            type="number"
            value={berat}
            onChange={(e) => setBerat(e.target.value)}
            placeholder="55"
            className="w-full rounded-lg border border-rona-blush/50 bg-white px-3 py-2 outline-none focus:border-humaira-rose"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Preferensi</span>
          <select
            value={preferensi}
            onChange={(e) => setPreferensi(e.target.value)}
            className="w-full rounded-lg border border-rona-blush/50 bg-white px-3 py-2 outline-none focus:border-humaira-rose"
          >
            <option value="pas">Pas di badan</option>
            <option value="longgar">Longgar / syar'i</option>
          </select>
        </label>
        <div className="sm:col-span-3">
          <button
            type="submit"
            className="rounded-full bg-humaira-rose px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-burgundy"
          >
            Cari ukuran saya
          </button>
        </div>
      </form>
      {hasil && (
        <div className="mt-4 rounded-lg border border-sage/40 bg-white p-4">
          <p className="text-sm text-mauve">Rekomendasi ukuran</p>
          <p className="font-display text-2xl text-burgundy">{hasil}</p>
          <p className="mt-1 text-xs text-mauve">
            Ukuran ini perkiraan. Cek tabel ukuran produk untuk detail cm.
          </p>
        </div>
      )}
    </div>
  );
}
