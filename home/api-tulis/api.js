// TULIS API - VERSI CEPAT
// - Migrasi tabel jalan SEKALI per isolate (dulu 14 query tiap request)
// - Feed dibatasi limit/offset, gambar TIDAK ikut di JSON (cuma has_img)
// - Gambar diambil lewat /api/tulis/img?id=  (di-cache browser)
// - Tanpa N+1 query (foto profil & like komen diambil sekaligus)
const ADMIN_EMAILS = ["admin@rumahgadang-ai.my.id", "naura@rumahgadang-ai.my.id", "defarel@rumahgadang-ai.my.id"];
const ICON = "https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/icon.png";

let readyPromise = null;
function ensureSchema(env) {
  if (!env.DB) return Promise.resolve();
  if (readyPromise) return readyPromise;
  readyPromise = (async () => {
    await env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS tulis (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT, email TEXT, name TEXT, picture TEXT, tulisImg TEXT, time INTEGER, likes INTEGER DEFAULT 0)`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS tulis_likes (tulis_id TEXT, email TEXT, time INTEGER, PRIMARY KEY(tulis_id, email))`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS tulis_komen (id INTEGER PRIMARY KEY AUTOINCREMENT, tulis_id TEXT, email TEXT, name TEXT, picture TEXT, text TEXT, time INTEGER, likes INTEGER DEFAULT 0, parent_id TEXT)`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS komen_likes (komen_id TEXT, email TEXT, time INTEGER, PRIMARY KEY(komen_id, email))`),
    ]);

    // Tambah kolom yang belum ada (cek sekali lewat PRAGMA, bukan ALTER buta)
    const cols = async (t) => new Set(((await env.DB.prepare(`PRAGMA table_info(${t})`).all()).results || []).map(c => c.name));
    const tc = await cols("tulis");
    const kc = await cols("tulis_komen");
    const addT = ["user_email TEXT", "judul TEXT", "isi TEXT", "img TEXT", "image TEXT", "url TEXT", "created_at INTEGER", "nama TEXT", "avatar TEXT", "has_img INTEGER"];
    let hasImgAdded = false;
    for (const c of addT) {
      const n = c.split(" ")[0];
      if (!tc.has(n)) { try { await env.DB.prepare(`ALTER TABLE tulis ADD COLUMN ${c}`).run(); if (n === "has_img") hasImgAdded = true; } catch {} }
    }
    if (!kc.has("parent_id")) { try { await env.DB.prepare(`ALTER TABLE tulis_komen ADD COLUMN parent_id TEXT`).run(); } catch {} }
    if (!kc.has("likes")) { try { await env.DB.prepare(`ALTER TABLE tulis_komen ADD COLUMN likes INTEGER DEFAULT 0`).run(); } catch {} }

    // Isi has_img untuk postingan lama (sekali saja, saat kolom baru dibuat)
    if (hasImgAdded) {
      try {
        await env.DB.prepare(`UPDATE tulis SET has_img = CASE WHEN COALESCE(tulisImg,'')!='' OR COALESCE(img,'')!='' OR COALESCE(image,'')!='' OR COALESCE(url,'')!='' THEN 1 ELSE 0 END`).run();
      } catch {}
    }

    // Index supaya hitung like/komen tidak scan seluruh tabel
    await env.DB.batch([
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_komen_tulis ON tulis_komen(tulis_id)`),
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_komen_parent ON tulis_komen(parent_id)`),
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_tulis_time ON tulis(id DESC)`),
    ]).catch(() => {});
  })().catch(e => { readyPromise = null; throw e; });
  return readyPromise;
}

export const TULIS_API = {
  async handle(req, env, url, cors) {
    const h = { "Content-Type": "application/json", ...cors, "Cache-Control": "no-store" };
    const pathname = url.pathname.toLowerCase();
    const method = req.method;
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { headers: h, status });

    try {
      if (!env.DB) return json({ ok: false, error: "DB belum di-set" }, 500);
      await ensureSchema(env);

      // 0. GAMBAR POSTINGAN (di-cache lama oleh browser/CDN)
      if (pathname === "/api/tulis/img" && method === "GET") {
        const id = url.searchParams.get("id") || "";
        const row = await env.DB.prepare(
          `SELECT COALESCE(NULLIF(tulisImg,''), NULLIF(img,''), NULLIF(image,''), NULLIF(url,'')) AS src FROM tulis WHERE id=?`
        ).bind(id).first();
        const src = row?.src;
        if (!src) return new Response("", { status: 404, headers: { "Access-Control-Allow-Origin": "*" } });
        if (!src.startsWith("data:")) return Response.redirect(src, 302);
        const mime = src.slice(5, src.indexOf(";")) || "image/jpeg";
        const bin = Uint8Array.from(atob(src.slice(src.indexOf(",") + 1)), c => c.charCodeAt(0));
        return new Response(bin, {
          headers: {
            "Content-Type": mime,
            "Cache-Control": "public, max-age=31536000, immutable",
            "Access-Control-Allow-Origin": "*"
          }
        });
      }

      // 1. GET FEED - BERTAHAP (limit/offset), TANPA DATA GAMBAR
      if (pathname === "/api/tulis" && method === "GET") {
        const me = (url.searchParams.get("me") || "").toLowerCase().trim();
        const limit = Math.min(Math.max(parseInt(url.searchParams.get("limit") || "8") || 8, 1), 30);
        const offset = Math.max(parseInt(url.searchParams.get("offset") || "0") || 0, 0);

        const r = await env.DB.prepare(`
          SELECT t.id, t.text, t.isi, t.judul, t.email, t.user_email, t.name, t.nama, t.picture, t.time, t.created_at,
                 COALESCE(t.has_img, 0) AS has_img,
                 (SELECT COUNT(*) FROM tulis_likes WHERE tulis_id = CAST(t.id AS TEXT)) AS likes,
                 (SELECT COUNT(*) FROM tulis_komen WHERE tulis_id = CAST(t.id AS TEXT)) AS komen_count,
                 EXISTS(SELECT 1 FROM tulis_likes WHERE tulis_id = CAST(t.id AS TEXT) AND LOWER(email) = ?) AS isLiked
          FROM (SELECT * FROM tulis ORDER BY id DESC LIMIT ? OFFSET ?) AS t
          ORDER BY t.id DESC
        `).bind(me, limit, offset).all();
        const list = r.results || [];

        // Foto profil: SATU query untuk semua yang butuh (bukan 1 query per postingan)
        const need = [...new Set(list
          .filter(x => !x.picture || x.picture.includes("icon.png"))
          .map(x => (x.user_email || x.email || "").toLowerCase().trim())
          .filter(Boolean))];
        if (need.length) {
          const ph = need.map(() => "?").join(",");
          const pics = {};
          for (const tbl of ["users", "rg_users"]) {
            try {
              const u = await env.DB.prepare(`SELECT LOWER(email) AS e, picture FROM ${tbl} WHERE LOWER(email) IN (${ph})`).bind(...need).all();
              for (const p of (u.results || [])) if (p.picture && p.picture.length > 10 && !pics[p.e]) pics[p.e] = p.picture;
            } catch {}
          }
          for (const x of list) {
            const e = (x.user_email || x.email || "").toLowerCase().trim();
            if (pics[e] && (!x.picture || x.picture.includes("icon.png"))) x.picture = pics[e];
          }
        }

        for (const x of list) { x.isLiked = !!x.isLiked; x.has_img = !!x.has_img; }
        return json(list);
      }

      // 2. POST TULIS (gambar disimpan SEKALI saja di tulisImg, bukan 4 kolom)
      if ((pathname === "/api/tulis" || pathname === "/api/tulis/add") && method === "POST") {
        const j = await req.json().catch(() => ({}));
        const list = Array.isArray(j) ? j : [j];
        for (const x of list) {
          const raw = (x.email || x.user_email || "").trim();
          const email = !raw ? "anon@rumahgadang-ai.my.id" : raw.includes("@") ? raw.toLowerCase() : raw.toLowerCase() + "@rumahgadang-ai.my.id";
          const name = x.name || x.nama || email.split("@")[0] || "Dunsanak";
          const text = x.text || x.isi || x.judul || "";
          const img = x.tulisImg || x.img || x.image || x.url || "";
          let pic = x.picture || x.avatar || "";
          const now = Date.now();
          if (!text && !img) continue;
          if (!pic || pic.includes("icon.png")) {
            try {
              let u = await env.DB.prepare("SELECT picture FROM users WHERE LOWER(email)=?").bind(email).first();
              if (!u) u = await env.DB.prepare("SELECT picture FROM rg_users WHERE LOWER(email)=?").bind(email).first();
              if (u?.picture) pic = u.picture;
            } catch {}
          }
          if (!pic) pic = ICON;
          await env.DB.prepare(
            `INSERT INTO tulis (judul, isi, text, email, user_email, name, nama, picture, avatar, tulisImg, time, created_at, likes, has_img) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,0,?)`
          ).bind(text.slice(0, 50), text, text, email, email, name, name, pic, pic, img, now, now, img ? 1 : 0).run();
        }
        return json({ ok: true });
      }

      // 3. LOVE POST - TANPA UNLIKE
      if (pathname === "/api/tulis/like" && method === "POST") {
        const b = await req.json().catch(() => ({}));
        const id = String(b.id || b.tulis_id || "");
        const email = (b.email || "").toLowerCase().trim();
        if (!id || !email) return json({ ok: false, error: "id/email kosong" }, 400);
        await env.DB.prepare(`INSERT OR IGNORE INTO tulis_likes (tulis_id,email,time) VALUES (?,?,?)`).bind(id, email, Date.now()).run();
        return json({ ok: true, status: "loved" });
      }

      // 4. KOMEN POST + THREAD parent_id
      if (pathname === "/api/tulis/komen" && method === "POST") {
        const b = await req.json().catch(() => ({}));
        const id = String(b.id || b.tulis_id || "");
        const email = (b.email || "").toLowerCase().trim();
        const text = (b.text || "").trim();
        const parent_id = String(b.parent_id || b.reply_to || "");
        if (!id || !email || !text) return json({ ok: false, error: "kosong" }, 400);
        const name = b.name || email.split("@")[0];
        const pic = b.picture || ICON;
        await env.DB.prepare(`INSERT INTO tulis_komen (tulis_id,email,name,picture,text,time,likes,parent_id) VALUES (?,?,?,?,?,?,0,?)`).bind(id, email, name, pic, text, Date.now(), parent_id).run();
        return json({ ok: true });
      }

      // 5. LIST KOMEN - SATU QUERY (tanpa N+1)
      if (pathname === "/api/tulis/komen" && method === "GET") {
        const id = url.searchParams.get("id") || url.searchParams.get("tulis_id") || "";
        const me = (url.searchParams.get("me") || "").toLowerCase().trim();
        const r = await env.DB.prepare(`
          SELECT k.id, k.tulis_id, k.email, k.name, k.picture, k.text, k.time, k.parent_id,
                 (SELECT COUNT(*) FROM komen_likes WHERE komen_id = CAST(k.id AS TEXT)) AS likes,
                 EXISTS(SELECT 1 FROM komen_likes WHERE komen_id = CAST(k.id AS TEXT) AND email = ?) AS isLiked
          FROM tulis_komen k
          WHERE k.tulis_id = ?
          ORDER BY k.time ASC
          LIMIT 200
        `).bind(me, String(id)).all();
        const list = (r.results || []).map(k => ({ ...k, isLiked: !!k.isLiked }));
        return json(list);
      }

      // 6. LOVE KOMEN - TANPA UNLIKE
      if (pathname === "/api/tulis/komen/like" && method === "POST") {
        const b = await req.json().catch(() => ({}));
        const komen_id = String(b.komen_id || b.id || "");
        const email = (b.email || "").toLowerCase().trim();
        if (!komen_id || !email) return json({ ok: false, error: "kosong" }, 400);
        await env.DB.prepare(`INSERT OR IGNORE INTO komen_likes (komen_id,email,time) VALUES (?,?,?)`).bind(komen_id, email, Date.now()).run();
        return json({ ok: true, status: "loved" });
      }

      // 7. HAPUS KOMEN SENDIRI
      if (pathname === "/api/tulis/komen/delete" && method === "POST") {
        const b = await req.json().catch(() => ({}));
        const komen_id = String(b.id || b.komen_id || "");
        const email = (b.email || "").toLowerCase().trim();
        if (!komen_id || !email) return json({ ok: false, error: "kosong" }, 400);
        const k = await env.DB.prepare(`SELECT email FROM tulis_komen WHERE id=?`).bind(komen_id).first();
        if (!k) return json({ ok: false, error: "komen gak ada" }, 404);
        const isOwner = (k.email || "").toLowerCase() === email;
        const isAdmin = ADMIN_EMAILS.includes(email);
        if (!isOwner && !isAdmin) return json({ ok: false, error: "bukan punya kamu bos" }, 403);
        await env.DB.batch([
          env.DB.prepare(`DELETE FROM tulis_komen WHERE id=?`).bind(komen_id),
          env.DB.prepare(`DELETE FROM tulis_komen WHERE parent_id=?`).bind(komen_id),
          env.DB.prepare(`DELETE FROM komen_likes WHERE komen_id=?`).bind(komen_id),
        ]);
        return json({ ok: true });
      }

      // 8. DELETE POST
      if (pathname === "/api/tulis/delete" && method === "POST") {
        const j = await req.json().catch(() => ({}));
        if (j.id) {
          const sid = String(j.id);
          await env.DB.batch([
            env.DB.prepare("DELETE FROM tulis WHERE id=?").bind(j.id),
            env.DB.prepare("DELETE FROM tulis_likes WHERE tulis_id=?").bind(sid),
            env.DB.prepare("DELETE FROM tulis_komen WHERE tulis_id=?").bind(sid),
          ]);
        }
        return json({ ok: true });
      }

    } catch (err) {
      return json({ ok: false, error: err.message }, 500);
    }
    return null;
  }
};

export const handle = TULIS_API.handle;
export default TULIS_API;
