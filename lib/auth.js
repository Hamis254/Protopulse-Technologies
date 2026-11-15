// Password login for the hidden admin, using a signed httpOnly cookie,
// with a login attempt limit and a minimum password length.
import { cookies, headers } from "next/headers";
import crypto from "node:crypto";

const COOKIE = "pp_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours
const MIN_PASSWORD = 12;
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

const attempts = globalThis.__ppAttempts || (globalThis.__ppAttempts = new Map());

const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "";
const sign = (value) => crypto.createHmac("sha256", secret()).update(value).digest("hex");
const digest = (s) => crypto.createHash("sha256").update(String(s)).digest();

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function passwordTooWeak() {
  return adminConfigured() && process.env.ADMIN_PASSWORD.length < MIN_PASSWORD;
}

async function clientKey() {
  const h = await headers();
  return (h.get("x-forwarded-for") || h.get("x-real-ip") || "local").split(",")[0].trim();
}

export async function isAdmin() {
  if (!adminConfigured() || passwordTooWeak()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [expires, sig] = value.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(sig);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

// Returns "ok", "wrong", "locked" or "weak".
export async function login(password) {
  if (!adminConfigured()) return "wrong";
  if (passwordTooWeak()) return "weak";
  const key = await clientKey();
  const now = Date.now();
  const rec = attempts.get(key);
  if (rec && now - rec.first < WINDOW_MS && rec.count >= MAX_ATTEMPTS) return "locked";

  const ok = crypto.timingSafeEqual(digest(password), digest(process.env.ADMIN_PASSWORD));
  if (!ok) {
    if (!rec || now - rec.first >= WINDOW_MS) attempts.set(key, { first: now, count: 1 });
    else rec.count += 1;
    return "wrong";
  }
  attempts.delete(key);
  const expires = String(now + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return "ok";
}

export async function logout() {
  (await cookies()).delete(COOKIE);
}
