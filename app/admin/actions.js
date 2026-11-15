"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, login, logout } from "@/lib/auth";
import { adminUrl } from "@/lib/admin-path";
import { addProduct, deleteProduct, updateProduct, adjustStock } from "@/lib/store";
import {
  addCourse, updateCourse, deleteCourse, addLesson, updateLesson, deleteLesson,
} from "@/lib/courses-store";
import { CATEGORIES } from "@/lib/site";
import { parseVideo } from "@/lib/video";

async function requireAdmin() {
  if (!(await isAdmin())) redirect(adminUrl());
}

function refresh() {
  revalidatePath("/", "layout");
}

function back(path, message) {
  const sep = path.includes("?") ? "&" : "?";
  redirect(adminUrl(path) + (message ? `${sep}message=${encodeURIComponent(message)}` : ""));
}

const str = (fd, k) => String(fd.get(k) ?? "").trim();
function intOrNull(fd, k) {
  const raw = str(fd, k);
  if (raw === "") return { value: null };
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n < 0) return { error: true };
  return { value: n };
}

export async function loginAction(formData) {
  const result = await login(str(formData, "password"));
  if (result === "ok") redirect(adminUrl());
  redirect(adminUrl(`?error=${result}`));
}

export async function logoutAction() {
  await logout();
  redirect(adminUrl());
}

// ---------- Products ----------
function readProduct(fd, returnTo) {
  const name = str(fd, "name");
  const description = str(fd, "description");
  const category = str(fd, "category");
  const image = str(fd, "image");
  const sku = str(fd, "sku");
  const price = intOrNull(fd, "price");
  const stock = intOrNull(fd, "stock");
  if (!name || !description || !CATEGORIES.some((c) => c.name === category)) back(returnTo, "Name, description and category are required");
  if (price.error) back(returnTo, "Price must be a positive number");
  if (stock.error) back(returnTo, "Stock must be a whole number, 0 or more");
  if (image && !/^https?:\/\//i.test(image)) back(returnTo, "Image must be a full link starting with https://");
  return {
    name, description, category, image, sku,
    price: price.value,
    stock: stock.value,
    inStock: fd.get("inStock") === "on",
    featured: fd.get("featured") === "on",
  };
}

export async function addProductAction(formData) {
  await requireAdmin();
  await addProduct(readProduct(formData, ""));
  refresh();
  back("", "Product added");
}

export async function updateProductAction(formData) {
  await requireAdmin();
  const id = str(formData, "id");
  await updateProduct(id, readProduct(formData, ""));
  refresh();
  back("", "Product saved");
}

export async function adjustStockAction(formData) {
  await requireAdmin();
  const delta = Number(str(formData, "delta"));
  if (Number.isFinite(delta) && delta !== 0) await adjustStock(str(formData, "id"), Math.trunc(delta));
  refresh();
  back("");
}

export async function toggleFeaturedAction(formData) {
  await requireAdmin();
  await updateProduct(str(formData, "id"), { featured: str(formData, "featured") !== "true" });
  refresh();
  back("");
}

export async function deleteProductAction(formData) {
  await requireAdmin();
  await deleteProduct(str(formData, "id"));
  refresh();
  back("", "Product deleted");
}

// ---------- Courses ----------
function readCourse(fd, returnTo) {
  const title = str(fd, "title");
  const summary = str(fd, "summary");
  const level = str(fd, "level") || "Beginner";
  const duration = str(fd, "duration");
  const image = str(fd, "image");
  const price = intOrNull(fd, "price");
  if (!title || !summary) back(returnTo, "Title and summary are required");
  if (price.error) back(returnTo, "Price must be a positive number");
  if (image && !/^https?:\/\//i.test(image)) back(returnTo, "Image must be a full link starting with https://");
  return { title, summary, level, duration, image, price: price.value, published: fd.get("published") === "on" };
}

export async function addCourseAction(formData) {
  await requireAdmin();
  await addCourse(readCourse(formData, "/courses"));
  refresh();
  back("/courses", "Course added");
}

export async function updateCourseAction(formData) {
  await requireAdmin();
  const id = str(formData, "id");
  await updateCourse(id, readCourse(formData, `/courses/${id}`));
  refresh();
  back(`/courses/${id}`, "Course saved");
}

export async function deleteCourseAction(formData) {
  await requireAdmin();
  await deleteCourse(str(formData, "id"));
  refresh();
  back("/courses", "Course deleted");
}

function readLesson(fd, returnTo) {
  const title = str(fd, "title");
  const summary = str(fd, "summary");
  const videoUrl = str(fd, "videoUrl");
  const duration = str(fd, "duration");
  if (!title) back(returnTo, "Lesson title is required");
  if (videoUrl && !parseVideo(videoUrl)) {
    back(returnTo, "Video link must be an https YouTube or Vimeo link, or a direct .mp4 / .webm link");
  }
  return { title, summary, videoUrl, duration, isPreview: fd.get("isPreview") === "on" };
}

export async function addLessonAction(formData) {
  await requireAdmin();
  const courseId = str(formData, "courseId");
  await addLesson(courseId, readLesson(formData, `/courses/${courseId}`));
  refresh();
  back(`/courses/${courseId}`, "Lesson added");
}

export async function updateLessonAction(formData) {
  await requireAdmin();
  const courseId = str(formData, "courseId");
  await updateLesson(courseId, str(formData, "lessonId"), readLesson(formData, `/courses/${courseId}`));
  refresh();
  back(`/courses/${courseId}`, "Lesson saved");
}

export async function deleteLessonAction(formData) {
  await requireAdmin();
  const courseId = str(formData, "courseId");
  await deleteLesson(courseId, str(formData, "lessonId"));
  refresh();
  back(`/courses/${courseId}`, "Lesson deleted");
}
