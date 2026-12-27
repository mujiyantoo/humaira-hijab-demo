"use client";

import { useMemo, useState } from "react";

const PERAN = ["Ayah", "Ibu", "Anak", "Bayi"];

export default function FamilyBuilder({ seri }) {
  const [anggota, setAnggota] = useState([
    { id: 1, peran: "Ayah", ukuran: "L" },
    { id: 2, peran: "Ibu", ukuran: "M" },
  ]);
  const [nextId, setNextId] = useState(3);

  const ukuranTersedia = seri?.sizes || ["S", "M", "L", "XL"];

  function tambah() {
    if (anggota.length >= 8) return;
    setAnggota([...anggota, { id: nextId, peran: "Anak", ukuran: ukuranTersedia[0] }]);
    setNextId(nextId + 1);
  }

  function ubah(id, field, value) {
    setAnggota(anggota.map((a) => (a.id === id ? { ...a, [field]: value } : a)));
  }

  function hapus(id) {
    setAnggota(anggota.filter((a) => a.id !== id));
  }

  const total = useMemo(() => (seri?.price || 0) * anggota.length, [seri, anggota.length]);
  const hemat = useMemo(() => Math.round(total * 0.1), [total]);

  return (
    <div className="rounded-humaira border border-rona-blush/40 bg-white p-5">
      <h3 className="font-display text-xl text-burgundy">Family Builder</h3>
      <p className="mt-1 text-sm text-mauve">
        Tambah anggota keluarga, pilih ukuran masing-masing, satu checkout.
      </p>

      <div className="mt-4 space-y-3">
        {anggota.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center gap-2 rounded-lg bg-petal/50 p-3">
            <select
              value={a.peran}
              onChange={(e) => ubah(a.id, "peran", e.target.value)}
              className="rounded-lg border border-rona-blush/50 bg-white px-3 py-1.5 text-sm"
            >
              {PERAN.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={a.ukuran}
              onChange={(e) => ubah(a.id, "ukuran", e.target.value)}
              className="rounded-lg border border-rona-blush/50 bg-white px-3 py-1.5 text-sm"
            >
              {ukuranTersedia.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
            <button
              onClick={() => hapus(a.id)}
              className="ml-auto text-sm text-mauve underline hover:text-humaira-rose"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={tambah}
        disabled={anggota.length >= 8}
        className="mt-3 rounded-full border border-humaira-rose px-4 py-2 text-sm font-semibold text-humaira-rose transition hover:bg-petal disabled:opacity-40"
      >
        + Tambah anggota ({anggota.length}/8)
      </button>

      <div className="mt-5 rounded-lg border border-sage/40 bg-petal/40 p-4">
        <div className="flex justify-between text-sm">
          <span className="text-mauve">Jumlah anggota</span>
          <span className="font-semibold">{anggota.length} orang</span>
        </div>
        <div className="mt-1 flex justify-between text-sm">
          <span className="text-mauve">Total</span>
          <span className="font-semibold">Rp{total.toLocaleString("id-ID")}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-sage">
          <span>Hemat bundel keluarga</span>
          <span className="font-semibold">Rp{hemat.toLocaleString("id-ID")}</span>
        </div>
      </div>
    </div>
  );
}
