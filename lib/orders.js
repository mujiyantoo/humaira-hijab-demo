import fs from "node:fs/promises";
import path from "node:path";

const REPO = process.env.GITHUB_REPO || "mujiyantoo/humaira-hijab-demo";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const API = "https://api.github.com";
const DIR_LOKAL = path.join(process.cwd(), "orders");

// Tanpa GITHUB_TOKEN_HUMAIRA, order disimpan sebagai file di folder orders/ (mode demo).
function pakaiGithub() {
  return Boolean(process.env.GITHUB_TOKEN_HUMAIRA);
}

function token() {
  return String(process.env.GITHUB_TOKEN_HUMAIRA || "").trim();
}

async function gh(p, init = {}) {
  const res = await fetch(`${API}${p}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token()}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  return res;
}

export function nomorOrder() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const hari = String(d.getDate()).padStart(2, "0");
  const acak = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `HJ-${y}${m}${hari}-${acak}`;
}

export async function simpanOrder(order) {
  if (!pakaiGithub()) {
    await fs.mkdir(DIR_LOKAL, { recursive: true });
    await fs.writeFile(path.join(DIR_LOKAL, `${order.order_no}.json`), JSON.stringify(order, null, 2));
    return `orders/${order.order_no}.json`;
  }

  const p = `orders/${order.order_no}.json`;
  const body = {
    message: `order: ${order.order_no}`,
    content: Buffer.from(JSON.stringify(order, null, 2), "utf8").toString("base64"),
    branch: BRANCH,
  };
  const res = await gh(`/repos/${REPO}/contents/${p}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`gagal simpan order: ${res.status} ${t.slice(0, 200)}`);
  }
  return p;
}

export async function bacaOrder(no) {
  if (!pakaiGithub()) {
    try {
      return JSON.parse(await fs.readFile(path.join(DIR_LOKAL, `${no}.json`), "utf8"));
    } catch {
      return null;
    }
  }

  const res = await gh(`/repos/${REPO}/contents/orders/${no}.json?ref=${BRANCH}`);
  if (!res.ok) return null;
  const j = await res.json();
  return JSON.parse(Buffer.from(j.content, "base64").toString("utf8"));
}

export async function perbaruiOrder(no, patch) {
  if (!pakaiGithub()) {
    const lama = await bacaOrder(no);
    if (!lama) throw new Error("order tidak ditemukan");
    const baru = { ...lama, ...patch, updated_at: new Date().toISOString() };
    await fs.writeFile(path.join(DIR_LOKAL, `${no}.json`), JSON.stringify(baru, null, 2));
    return baru;
  }

  const p = `orders/${no}.json`;
  const cur = await gh(`/repos/${REPO}/contents/${p}?ref=${BRANCH}`);
  if (!cur.ok) throw new Error("order tidak ditemukan");
  const cj = await cur.json();
  const lama = JSON.parse(Buffer.from(cj.content, "base64").toString("utf8"));
  const baru = { ...lama, ...patch, updated_at: new Date().toISOString() };
  const res = await gh(`/repos/${REPO}/contents/${p}`, {
    method: "PUT",
    body: JSON.stringify({
      message: `order ${no}: ${patch.status || "update"}`,
      content: Buffer.from(JSON.stringify(baru, null, 2), "utf8").toString("base64"),
      sha: cj.sha,
      branch: BRANCH,
    }),
  });
  if (!res.ok) throw new Error(`gagal update: ${res.status}`);
  return baru;
}

export async function daftarOrder(limit = 60) {
  if (!pakaiGithub()) {
    let nama = [];
    try {
      nama = (await fs.readdir(DIR_LOKAL)).filter((n) => n.endsWith(".json"));
    } catch {
      return [];
    }
    nama.sort().reverse();
    const out = [];
    for (const n of nama.slice(0, limit)) {
      try {
        out.push(JSON.parse(await fs.readFile(path.join(DIR_LOKAL, n), "utf8")));
      } catch {}
    }
    return out;
  }

  const res = await gh(`/repos/${REPO}/contents/orders?ref=${BRANCH}`);
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`gagal baca daftar: ${res.status}`);
  const items = await res.json();
  const files = items
    .filter((x) => x.type === "file" && x.name.endsWith(".json"))
    .sort((a, b) => b.name.localeCompare(a.name))
    .slice(0, limit);

  const out = [];
  for (const f of files) {
    const r = await gh(`/repos/${REPO}/contents/${f.path}?ref=${BRANCH}`);
    if (!r.ok) continue;
    const j = await r.json();
    try {
      out.push(JSON.parse(Buffer.from(j.content, "base64").toString("utf8")));
    } catch (e) {}
  }
  return out;
}

export async function kirimTelegram(teks) {
  const tok = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!tok || !chat) return { ok: false, alasan: "telegram belum diset" };
  const res = await fetch(`https://api.telegram.org/bot${tok}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat,
      text: teks,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });
  return { ok: res.ok };
}
