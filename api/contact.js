// Vercel function. No personal data is stored or returned to the caller.
const attempts = new Map();
const windowMs = 60_000;
function limited(ip) {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.until <= now) attempts.delete(key);
  }
  const counter = attempts.get(ip) || { count: 0, until: now + windowMs };
  attempts.set(ip, counter);
  return ++counter.count > 4;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  const enabled = Boolean(RESEND_API_KEY && CONTACT_FROM && CONTACT_TO);
  if (req.method === "GET") return res.status(200).json({ enabled });
  const reject = status => res.status(status).json({accepted: false});
  if (req.method !== "POST") return reject(405);
  if (!enabled) return reject(503);
  if (req.headers["sec-fetch-site"] === "cross-site") return reject(403);
  if (!/^application\/json\b/i.test(req.headers["content-type"] || "")) return reject(415);
  const {name, email, note, id, website} = req.body || {};
  if (website || ![name,email,note,id].every(value => typeof value === "string" && value.trim())
    || name.length > 80 || email.length > 254 || note.length > 1000 || /[\r\n]/.test(name)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[0-9a-f-]{36}$/i.test(id)) return reject(400);
  if (limited(req.headers["x-vercel-forwarded-for"] || req.socket?.remoteAddress)) return reject(429);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + RESEND_API_KEY,
        "Idempotency-Key": "portfolio/" + id,
      },
      body: JSON.stringify({
        from: CONTACT_FROM, to: [CONTACT_TO], reply_to: email,
        subject: "Portfolio message from " + name.trim(),
        text: note.trim() + "\n\n" + name.trim() + "\n" + email,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok || !(await response.json()).id) return reject(502);
    return res.status(200).json({accepted: true});
  } catch {
    return reject(502);
  }
}
