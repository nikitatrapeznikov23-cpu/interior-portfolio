const SESSION_COOKIE = "__Host-portfolio_session";
const SESSION_TTL = 60 * 60 * 24 * 7;
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const ALLOWED_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "=".repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}

async function makeSession(secret) {
  const payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_TTL })));
  return payload + "." + base64url(await sign(payload, secret));
}

async function validSession(request, secret) {
  const cookie = request.headers.get("cookie") || "";
  const token = cookie.split(";").map(part => part.trim()).find(part => part.startsWith(SESSION_COOKIE + "="))?.slice(SESSION_COOKIE.length + 1);
  if (!token || !secret) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  try {
    const expected = await sign(payload, secret);
    const actual = fromBase64url(signature);
    if (actual.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
    if (diff !== 0) return false;
    const data = JSON.parse(new TextDecoder().decode(fromBase64url(payload)));
    return Number(data.exp) > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function cookie(value, maxAge) {
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

function hasDatabase(env) {
  return Boolean(env.DB && typeof env.DB.prepare === "function");
}

function hasMedia(env) {
  return Boolean(env.MEDIA && typeof env.MEDIA.put === "function");
}

async function requireAuth(request, env) {
  return validSession(request, env.SESSION_SECRET);
}

async function hasYear(db) {
  const columns = await db.prepare("PRAGMA table_info(projects)").all();
  return columns.results.some(column => column.name === "design_year");
}

async function ensureYear(db) {
  if (await hasYear(db)) return;
  try {
    await db.prepare("ALTER TABLE projects ADD COLUMN design_year INTEGER").run();
  } catch (error) {
    if (!(await hasYear(db))) throw error;
  }
}

async function submitProject(request, url) {
  if (request.method !== "POST") return json({error: "method"}, 405);
  if (!["trapeznikovdesign.ru", "www.trapeznikovdesign.ru"].includes(url.hostname) ||
      request.headers.get("Origin") !== url.origin) return json({error: "origin"}, 403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return json({error: "type"}, 415);
  if (Number(request.headers.get("Content-Length")) > 32768) return json({error: "size"}, 413);
  const input = await request.json().catch(() => null);
  if (!input || input._honey) return json({error: "invalid"}, 400);
  const fields = {};
  for (const key of ["name", "city", "contact", "area", "object_type", "service", "message", "consent"]) {
    const value = input[key] ?? "";
    if (typeof value !== "string" || value.length > (key === "message" ? 5000 : 256)) return json({error: "invalid"}, 400);
    fields[key] = value.trim();
  }
  if (!fields.name || !fields.contact || !fields.city || !fields.object_type || !fields.consent)
    return json({error: "invalid"}, 400);
  const site = "https://trapeznikovdesign.ru/";
  fields._subject = "Новая заявка с сайта TRAPEZNIKOV DESIGN";
  fields._url = site;
  fields._template = "table";
  fields.message = [
    'Имя: ' + fields.name,
    'Контакт: ' + fields.contact,
    'Объект: ' + fields.object_type,
    'Город: ' + fields.city,
    'Площадь: ' + (fields.area ? fields.area + ' м²' : 'не указана'),
    'Формат: ' + fields.service,
    'Задача: ' + (fields.message || 'не указана'),
  ].join('\n');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch("https://formsubmit.co/ajax/trapeznikovdesign@mail.ru", {
      method: "POST", redirect: "error", signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: site, Origin: new URL(site).origin },
      body: JSON.stringify(fields)
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !(result?.success === true || result?.success === "true")) {
      console.warn("FormSubmit unconfirmed", response.status, result ? "json" : "invalid response");
      return json({error: "unconfirmed"}, 502);
    }
    return json({success: true});
  } catch {
    return controller.signal.aborted ? json({error:"timeout"}, 504) : json({error:"network"}, 503);
  } finally {
    clearTimeout(timer);
  }
}

async function handleApi(request, env, url) {
  if (url.pathname === "/api/project-request") return submitProject(request, url);
  const path = url.pathname;
  if (request.method === "POST" && path === "/api/auth/login") {
    if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return json({ error: "Админ-доступ ещё не настроен в Cloudflare." }, 503);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Некорректный запрос." }, 400); }
    const supplied = String(body.password || "");
    const expected = String(env.ADMIN_PASSWORD);
    const a = new TextEncoder().encode(supplied);
    const b = new TextEncoder().encode(expected);
    let diff = a.length ^ b.length;
    const max = Math.max(a.length, b.length);
    for (let i = 0; i < max; i++) diff |= (a[i] || 0) ^ (b[i] || 0);
    if (diff !== 0) return json({ error: "Неверный пароль." }, 401);
    const token = await makeSession(env.SESSION_SECRET);
    return json({ ok: true }, 200, { "set-cookie": cookie(token, SESSION_TTL) });
  }

  if (request.method === "POST" && path === "/api/auth/logout") {
    return json({ ok: true }, 200, { "set-cookie": cookie("", 0) });
  }

  if (request.method === "GET" && path === "/api/auth/session") {
    return json({ authenticated: await requireAuth(request, env) });
  }

  if (path.startsWith("/api/admin/") && !(await requireAuth(request, env))) {
    return json({ error: "Требуется авторизация." }, 401);
  }

  if (path === "/api/projects" && request.method === "GET") {
    if (!hasDatabase(env)) return json({ projects: [], setupRequired: true });
    const result = await env.DB.prepare(`SELECT id, title, ${await hasYear(env.DB) ? "design_year" : "NULL AS design_year"}, category, location, area, status, sort_order, cover_key, gallery_json, created_at, updated_at FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, created_at DESC`).all();
    return json({ projects: result.results || [] });
  }

  if (path === "/api/admin/projects" && request.method === "GET") {
    if (!hasDatabase(env)) return json({ error: "Не подключена база данных D1." }, 503);
    const result = await env.DB.prepare(`SELECT id, title, ${await hasYear(env.DB) ? "design_year" : "NULL AS design_year"}, category, location, area, status, sort_order, is_published, cover_key, gallery_json, created_at, updated_at FROM projects ORDER BY sort_order ASC, created_at DESC`).all();
    return json({ projects: result.results || [] });
  }

  if (path === "/api/admin/projects" && request.method === "POST") {
    if (!hasDatabase(env)) return json({ error: "Не подключена база данных D1." }, 503);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Некорректный запрос." }, 400); }
    const title = String(body.title || "").trim();
    if (!title) return json({ error: "Укажи название проекта." }, 400);
    const id = crypto.randomUUID();
    const category = ["Жилые пространства", "Коммерческие помещения", "Другое"].includes(body.category) ? body.category : "Жилые пространства";
    const year = String(body.design_year ?? "").trim();
    if (year && !/^[1-9]\d{3}$/.test(year)) return json({ error: "Укажи год дизайн-проекта четырьмя цифрами." }, 400);
    await ensureYear(env.DB);
    const gallery = Array.isArray(body.gallery) ? body.gallery.filter(value => typeof value === "string").slice(0, 100) : [];
    const cover = gallery.includes(body.cover) ? body.cover : (gallery[0] || null);
    await env.DB.prepare("INSERT INTO projects (id, design_year, title, category, location, area, status, sort_order, is_published, cover_key, gallery_json, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))")
      .bind(id, year ? Number(year) : null, title, category, String(body.location || "").trim(), String(body.area || "").trim(), String(body.status || "Дизайн-проект").trim(), Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0, body.is_published ? 1 : 0, cover, JSON.stringify(gallery)).run();
    return json({ ok: true, id });
  }

  const projectMatch = path.match(/^\/api\/admin\/projects\/([\w-]+)$/);
  if (projectMatch && request.method === "PUT") {
    if (!hasDatabase(env)) return json({ error: "Не подключена база данных D1." }, 503);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Некорректный запрос." }, 400); }
    const title = String(body.title || "").trim();
    if (!title) return json({ error: "Укажи название проекта." }, 400);
    const year = String(body.design_year ?? "").trim();
    if (year && !/^[1-9]\d{3}$/.test(year)) return json({ error: "Укажи год дизайн-проекта четырьмя цифрами." }, 400);
    await ensureYear(env.DB);
    const gallery = Array.isArray(body.gallery) ? body.gallery.filter(value => typeof value === "string").slice(0, 100) : [];
    const cover = gallery.includes(body.cover) ? body.cover : (gallery[0] || null);
    await env.DB.prepare("UPDATE projects SET design_year=COALESCE(?, design_year), title=?, category=?, location=?, area=?, status=?, sort_order=?, is_published=?, cover_key=?, gallery_json=?, updated_at=datetime('now') WHERE id=?")
      .bind(year ? Number(year) : null, title, ["Жилые пространства", "Коммерческие помещения", "Другое"].includes(body.category) ? body.category : "Жилые пространства", String(body.location || "").trim(), String(body.area || "").trim(), String(body.status || "").trim(), Number(body.sort_order) || 0, body.is_published ? 1 : 0, cover, JSON.stringify(gallery), projectMatch[1]).run();
    return json({ ok: true });
  }

  if (projectMatch && request.method === "DELETE") {
    if (!hasDatabase(env)) return json({ error: "Не подключена база данных D1." }, 503);
    await env.DB.prepare("DELETE FROM projects WHERE id=?").bind(projectMatch[1]).run();
    return json({ ok: true });
  }

  if (path === "/api/admin/uploads" && request.method === "POST") {
    if (!hasMedia(env)) return json({ error: "Не подключено хранилище R2." }, 503);
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return json({ error: "Файл не найден." }, 400);
    if (!ALLOWED_TYPES.has(file.type)) return json({ error: "Поддерживаются JPG, PNG, WebP и AVIF." }, 415);
    if (file.size < 1 || file.size > MAX_UPLOAD_BYTES) return json({ error: "Размер файла должен быть не более 20 МБ." }, 413);
    const key = `projects/${crypto.randomUUID()}.${ALLOWED_TYPES.get(file.type)}`;
    await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" } });
    return json({ ok: true, key, url: `/media/${key}` });
  }

  return json({ error: "Маршрут не найден." }, 404);
}

async function handleMedia(request, env, url) {
  if (request.method !== "GET" || !hasMedia(env)) return new Response("Not found", { status: 404 });
  const key = decodeURIComponent(url.pathname.slice("/media/".length));
  if (!key.startsWith("projects/") || key.includes("..")) return new Response("Not found", { status: 404 });
  const object = await env.MEDIA.get(key);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("x-content-type-options", "nosniff");
  return new Response(object.body, { headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "interior-portfolio.nikitatrapeznikov23.workers.dev") {
      url.protocol = "https:";
      url.hostname = "trapeznikovdesign.ru";
      url.port = "";
      return Response.redirect(url.href, request.method === "GET" || request.method === "HEAD" ? 301 : 308);
    }
    // Serve webmaster files directly, avoiding the static .html redirect.
    if ((url.pathname === "/yandex_88c8ce8fd084dc13.html" || url.pathname === "/google04c97c5087f0e1a6.html") && (request.method === "GET" || request.method === "HEAD")) {
      url.pathname = url.pathname.slice(0, -5);
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname.startsWith("/api/")) {
      try { return await handleApi(request, env, url); }
      catch (error) {
        console.error("API error", error);
        return json({ error: "Внутренняя ошибка сервера." }, 500);
      }
    }
    if (url.pathname.startsWith("/media/")) return handleMedia(request, env, url);
    return env.ASSETS.fetch(request);
  },
};
