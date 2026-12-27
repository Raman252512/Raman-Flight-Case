import { mediaSection, uploadValues, chatMessages, loginView, setupView, accountProblem, inboxView } from '../shared/features.mjs';
const categories = {
  custom: 'Custom Flight Cases', instruments: 'Musical Instrument Cases',
  audio: 'DJ & Audio Equipment Cases', displays: 'LED & LCD Display Cases',
  industrial: 'Industrial Equipment Cases', tools: 'Tool Cases',
  trolleys: 'Trolley Cases', other: 'Not sure yet'
};
const fields = ['name', 'phone', 'email', 'caseType', 'message', 'submittedAt'];
const labels = ['Name', 'Phone', 'Email', 'Case type', 'Project details', 'Submitted (UTC)'];
const cookieName = '__Host-raman_admin';
const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};
const error = (status, message) => Object.assign(new Error(message), { status });
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const hex = (bytes) => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
const token = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const hash = async (value) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
async function matches(a, b) {
  const [x, y] = await Promise.all([hash(a), hash(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
const rounds = 20000;
async function passwordHash(password, salt, iterations = rounds) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations }, key, 256));
}
const adminId = (values) => (values.get('username') || '').trim().toLowerCase();
const adminPassword = (values) => (values.get('password') || '').trim();
function response(body, status = 200, type = 'text/html; charset=utf-8', extra = {}) {
  return new Response(body, { status, headers: { ...securityHeaders, 'Content-Type': type, 'Cache-Control': 'no-store', ...extra } });
}
const json = (body, status = 200) => response(JSON.stringify(body), status, 'application/json; charset=utf-8');
const wantsJson = (request) => request.headers.get('accept')?.includes('application/json');
const html = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${escape(title)} | Raman Flight Case</title><link rel="stylesheet" href="/styles.css"></head>
<body><main class="wrap admin"><h1>${escape(title)}</h1>${body}</main></body></html>`;
const redirect = (cookie) => response(null, 303, undefined, { Location: '/admin', ...(cookie && { 'Set-Cookie': cookie }) });
const cookie = (value, age) => `${cookieName}=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;

async function form(request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  if ((origin && origin !== new URL(request.url).origin) || (site && !['same-origin', 'none'].includes(site))) {
    throw error(403, 'This request must come from this website.');
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/x-www-form-urlencoded') {
    throw error(415, 'Unsupported form format.');
  }
  const max = 30000;
  if (Number(request.headers.get('content-length')) > max) throw error(413, 'This request is too large.');
  const reader = request.body?.getReader();
  if (!reader) return new URLSearchParams();
  let size = 0, body = '';
  const decoder = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) { await reader.cancel(); throw error(413, 'This request is too large.'); }
    body += decoder.decode(value, { stream: true });
  }
  return new URLSearchParams(body + decoder.decode());
}
async function limit(db, request, scope, cap) {
  const window = Math.floor(Date.now() / 900000);
  const address = request.headers.get('CF-Connecting-IP') || 'local';
  const key = await hash(`${scope}:${window}:${address}`);
  const { count } = await db.prepare(`INSERT INTO rate_limits (key, period, count) VALUES (?, ?, 1)
    ON CONFLICT(key) DO UPDATE SET count = count + 1 WHERE count < ? RETURNING count`).bind(key, window, cap).first() || {};
  if (!count) throw error(429, 'Too many attempts. Please try again later.');
  if (count === 1 && Math.random() < 0.03) await db.prepare('DELETE FROM rate_limits WHERE period < ?').bind(window - 1).run();
}
const success = 'We received your quote request. Raman Flight Case will use the contact details you provided to follow up.';
function quoteResult(request, status, message) {
  return wantsJson(request) ? json({ message }, status) : response(html(status < 400 ? 'Quote request received' : 'Quote request could not be sent',
    `<p>${escape(message)}</p><a href="/contact#quote">Back to the contact page</a>`), status);
}
function csvCell(value) {
  const text = String(value ?? '');
  const safe = /^[\t\r\n]|^\s*[=+@\-＝＋＠－]/u.test(text) ? "'" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}
function fieldValue(row, field) {
  return field === 'caseType' ? (Object.hasOwn(categories, row[field]) ? categories[row[field]] : '—') : row[field];
}
function adminPage(rows, csrf, studio) {
  return html('Quote requests', `<p>${rows.length} most recent request(s), newest first.</p>
<div class="actions"><a class="button" href="/download-csv">Download list</a><a class="button outline" href="#media-studio">Photos & videos</a><a class="button outline" href="/">View website</a><form method="post" action="/admin/logout"><input type="hidden" name="csrf" value="${csrf}"><button class="button outline">Sign out</button></form></div>
${inboxView(rows, categories)}
<div id="media-studio">${studio}</div>`);
}

export async function handle(request, env) {
  const path = new URL(request.url).pathname.replace(/\/$/, '') || '/';
  const method = request.method;
  const db = env.QUOTES_DB;
  try {
    if (path === '/api/chat') {
      if (method !== 'POST') return json({message:'Use POST.'},405);
      const values = await form(request);
      let messages; try { messages = chatMessages(JSON.parse(values.get('messages')), values.get('lang')); } catch (err) { throw error(400,'Invalid conversation.'); }
      if (!env.AI || !db) return json({message:'AI abhi available nahi hai. Continue on WhatsApp se hamari team se baat karein.'},503);
      await limit(db,request,'chat',20);
      const day = new Date().toISOString().slice(0,10);
      const usage = await db.prepare('INSERT INTO ai_daily (day,count) VALUES (?,1) ON CONFLICT(day) DO UPDATE SET count = count + 1 WHERE count < 40 RETURNING count').bind(day).first();
      if (!usage) return json({message:'Aaj ki AI chat limit poori ho gayi hai. WhatsApp par team aapki help karegi.'},429);
      let result;
      try {
        result = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {messages,max_tokens:240});
      } catch {
        return json({message:'AI abhi jawab nahi de saka. Thodi der baad try karein, ya Continue on WhatsApp se team se baat karein.'},503);
      }
      if (typeof result?.response !== 'string' || !result.response.trim()) throw error(503,'AI jawab nahi de saka. WhatsApp par team se baat karein.');
      return json({message:result.response.slice(0,1200)});
    }
    if (method === 'GET' && path === '/api/media') {
      if (!db || !env.MEDIA_BUCKET) return json({items:[]});
      const {results} = await db.prepare('SELECT * FROM media WHERE published = 1 ORDER BY createdAt DESC LIMIT 200').all();
      return json({items:results});
    }
    if (['GET','HEAD'].includes(method) && /^\/media\/[a-f0-9-]{36}$/.test(path)) {
      if (!db || !env.MEDIA_BUCKET) throw error(404,'Media not found.');
      const item = await db.prepare('SELECT * FROM media WHERE id = ? AND published = 1').bind(path.slice(7)).first();
      if (!item) throw error(404,'Media not found.');
      const obj = await env.MEDIA_BUCKET.get(item.id, {range:request.headers});
      if (!obj) throw error(404,'Media not found.');
      const headers = {'Content-Type':item.type,'Content-Length':String(obj.range?.length ?? obj.size),'Accept-Ranges':'bytes'};
      if (obj.range) headers['Content-Range'] = `bytes ${obj.range.offset}-${obj.range.offset+obj.range.length-1}/${obj.size}`;
      return response(method === 'HEAD' ? null : obj.body,obj.range ? 206 : 200,item.type,headers);
    }
    if (path === '/submit') {
      if (method !== 'POST') return response(null, 405, undefined, { Allow: 'POST' });
      const values = await form(request);
      if (!db) throw error(503, 'Quote requests are temporarily unavailable. Please contact us on WhatsApp.');
      await limit(db, request, 'quote', 12);
      if (values.get('website')) return quoteResult(request, 201, success);
      const row = fields.slice(0, 5).map((field) => (values.get(field) || '').trim());
      const [name, phone, email, type, message] = row;
      if (!name || name.length > 100 || !/^[+\d ().-]{7,30}$/.test(phone) || phone.replace(/\D/g, '').length < 7
          || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          || !Object.hasOwn(categories, type) || !message || message.length > 2000) {
        throw error(400, 'Please provide a name, valid phone and email, case type, and project details.');
      }
      await db.prepare('INSERT INTO quotes (name, phone, email, caseType, message, submittedAt) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(...row, new Date().toISOString()).run();
      return quoteResult(request, 201, success);
    }
    if (path === '/admin' || path.startsWith('/admin/') || path === '/download-csv') {
      if (!db) throw error(404, 'Page not found.');
      const id = request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-raman_admin=([a-f0-9]{64})(?:;|$)/)?.[1];
      const session = id ? await db.prepare('SELECT csrf FROM admin_sessions WHERE id = ? AND expires > ?')
        .bind(await hash(id), Date.now()).first() : null;
      const startSession = async (...before) => {
        const fresh = token();
        const now = Date.now();
        await db.batch([...before,
          db.prepare('DELETE FROM admin_sessions WHERE expires <= ? OR id = ?').bind(now, id ? await hash(id) : ''),
          db.prepare('INSERT INTO admin_sessions (id, csrf, expires) VALUES (?, ?, ?)').bind(await hash(fresh), token(), now + 28800000)
        ]);
        return redirect(cookie(fresh, 28800));
      };
      if (path === '/admin/setup' && ['GET', 'POST'].includes(method)) {
        await limit(db, request, 'setup', 40);
        const values = method === 'POST' ? await form(request) : new URL(request.url).searchParams;
        const key = values.get('key') || '';
        const keyHash = await hash(key);
        const valid = /^[a-f0-9]{64}$/.test(key) && await db.prepare('SELECT 1 AS ok FROM admin_setup WHERE key = ? AND expires > ?').bind(keyHash, Date.now()).first();
        if (!valid) throw error(404, 'Ye link purana ho gaya hai ya use ho chuka hai.');
        if (method === 'GET') return response(setupView(key));
        const username = adminId(values), password = adminPassword(values);
        const problem = accountProblem(username, password);
        if (problem) return response(setupView(key, problem, username), 400);
        const salt = token();
        const saved = await passwordHash(password, salt);
        // Deleting the key first means that a link can only be used once.
        const used = await db.prepare('DELETE FROM admin_setup WHERE key = ? AND expires > ? RETURNING key').bind(keyHash, Date.now()).first();
        if (!used) throw error(404, 'Ye link purana ho gaya hai ya use ho chuka hai.');
        return startSession(
          db.prepare(`INSERT INTO admin_account (id, username, salt, hash, iterations) VALUES (1, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET username = excluded.username, salt = excluded.salt, hash = excluded.hash, iterations = excluded.iterations`).bind(username, salt, saved, rounds),
          db.prepare('DELETE FROM admin_sessions')
        );
      }
      if (method === 'POST' && path === '/admin/login') {
        const values = await form(request);
        await limit(db, request, 'login', 6);
        const account = await db.prepare('SELECT username, salt, hash, iterations FROM admin_account WHERE id = 1').first();
        const username = adminId(values);
        const given = await passwordHash(adminPassword(values), account?.salt || 'none', account?.iterations || rounds);
        const correct = [await matches(username, account?.username || ''), await matches(given, account?.hash || '')];
        if (!account || correct.includes(false)) return response(loginView('That ID or password is not correct. Check both and try again.', { withId: true, username }), 401);
        return startSession();
      }
      if (method === 'GET' && path === '/admin') {
        if (!session) return response(loginView('', { withId: true }));
        const { results } = await db.prepare('SELECT name, phone, email, caseType, message, submittedAt FROM quotes ORDER BY id DESC LIMIT 100').all();
        const media = await db.prepare('SELECT * FROM media ORDER BY createdAt DESC LIMIT 200').all();
        return response(adminPage(results, session.csrf,mediaSection(media.results,session.csrf,Boolean(env.MEDIA_BUCKET))));
      }
      if (!session) throw error(401, 'Please sign in at /admin.');
      if (method === 'POST' && path === '/admin/media/upload') {
        if (!env.MEDIA_BUCKET) throw error(503,'Media storage is not configured.');
        const origin = request.headers.get('origin');
        const site = request.headers.get('sec-fetch-site');
        if ((origin && origin !== new URL(request.url).origin) || (site && !['same-origin','none'].includes(site))) throw error(403,'Invalid request origin.');
        const upload = await uploadValues(request,session.csrf);
        const count = await db.prepare('SELECT count(*) AS total FROM media').first();
        if (count.total >= 200) throw error(400,'Media library is full (200 files).');
        await env.MEDIA_BUCKET.put(upload.item.id,upload.bytes,{httpMetadata:{contentType:upload.item.type}});
        const i = upload.item;
        try { await db.prepare('INSERT INTO media (id,title,type,size,published,createdAt) VALUES (?,?,?,?,?,?)').bind(i.id,i.title,i.type,i.size,i.published ? 1 : 0,i.createdAt).run(); }
        catch (err) { await env.MEDIA_BUCKET.delete(i.id); throw err; }
        return response(null,303,undefined,{Location:'/admin#media-studio'});
      }
      if (method === 'POST' && path === '/admin/media/publish') {
        const values = await form(request);
        if (!(await matches(values.get('csrf') || '',session.csrf))) throw error(403,'Invalid form token.');
        await db.prepare('UPDATE media SET published = ? WHERE id = ?').bind(values.get('published') === '1' ? 1 : 0,values.get('id')).run();
        return response(null,303,undefined,{Location:'/admin#media-studio'});
      }
      if (method === 'GET' && (path === '/admin/data' || path === '/download-csv')) {
        const { results } = await db.prepare('SELECT name, phone, email, caseType, message, submittedAt FROM quotes ORDER BY id DESC LIMIT 1000').all();
        if (path === '/admin/data') return json({ submissions: results });
        const lines = [labels.map(csvCell).join(','), ...results.map((row) => fields.map((field) => csvCell(fieldValue(row, field))).join(','))];
        return response(lines.join('\r\n') + '\r\n', 200, 'text/csv; charset=utf-8', { 'Content-Disposition': 'attachment; filename="quote-requests.csv"' });
      }
      if (method === 'POST' && path === '/admin/logout') {
        const values = await form(request);
        if (!(await matches(values.get('csrf') || '', session.csrf))) throw error(403, 'Invalid form token.');
        await db.prepare('DELETE FROM admin_sessions WHERE id = ?').bind(await hash(id)).run();
        return redirect(cookie('', 0));
      }
      throw error(404, 'Page not found.');
    }
    return env.ASSETS.fetch(request);
  } catch (err) {
    const status = err.status || 500;
    if (status === 500) console.error('Pages request failed:', path === '/submit' ? 'quote' : 'admin', err.name);
    const message = status === 500 ? 'Something went wrong. Please try again or contact us on WhatsApp.' : err.message;
    if (path.startsWith('/api/')) return json({message},status);
    if (path === '/submit') return quoteResult(request, status, message);
    return response(html(message, '<a href="/admin">Admin sign in</a> · <a href="/">Return to the website</a>'), status);
  }
}
export default { fetch: handle };
