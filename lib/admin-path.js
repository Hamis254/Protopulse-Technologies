// Server-side helper: builds links to the hidden admin area.
export function adminBase() {
  const secret = (process.env.ADMIN_PATH || "").replace(/^\/+|\/+$/g, "");
  return secret ? "/" + secret : "/admin";
}

export function adminUrl(path = "") {
  if (!path) return adminBase();
  return adminBase() + (path.startsWith("/") || path.startsWith("?") ? path : "/" + path);
}
