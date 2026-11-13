"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, login, logout } from "@/lib/auth";
import { addProduct, deleteProduct, updateProduct } from "@/lib/store";
import { CATEGORIES } from "@/lib/site";

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
}

export async function loginAction(formData) {
  const ok = await login(String(formData.get("password") || ""));
  redirect(ok ? "/admin" : "/admin?error=1");
}

export async function logoutAction() {
  await logout();
  redirect("/admin");
}

export async function addProductAction(formData) {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const category = String(formData.get("category") || "");
  const priceRaw = String(formData.get("price") || "").trim();
  const image = String(formData.get("image") || "").trim();

  if (!name || !description || !CATEGORIES.some((c) => c.name === category)) {
    redirect("/admin?message=Name%2C%20description%20and%20category%20are%20required");
  }
  const price = priceRaw === "" ? null : Math.round(Number(priceRaw));
  if (price !== null && (!Number.isFinite(price) || price < 0)) {
    redirect("/admin?message=Price%20must%20be%20a%20positive%20number");
  }
  if (image && !/^https?:\/\//i.test(image)) {
    redirect("/admin?message=Image%20must%20be%20a%20full%20link%20starting%20with%20https%3A%2F%2F");
  }

  await addProduct({
    name,
    description,
    category,
    price,
    image,
    inStock: formData.get("inStock") === "on",
    featured: formData.get("featured") === "on",
  });
  refresh();
  redirect("/admin?message=Product%20added");
}

export async function toggleStockAction(formData) {
  await requireAdmin();
  await updateProduct(String(formData.get("id")), { inStock: formData.get("inStock") !== "true" });
  refresh();
  redirect("/admin");
}

export async function toggleFeaturedAction(formData) {
  await requireAdmin();
  await updateProduct(String(formData.get("id")), { featured: formData.get("featured") !== "true" });
  refresh();
  redirect("/admin");
}

export async function deleteProductAction(formData) {
  await requireAdmin();
  await deleteProduct(String(formData.get("id")));
  refresh();
  redirect("/admin?message=Product%20deleted");
}
