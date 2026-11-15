// Course storage. Uses Postgres (Neon) when DATABASE_URL is set, otherwise data/courses.json.
// A course holds its lessons. Each lesson has an optional videoUrl (the "video holder").
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { slugify } from "@/lib/utils";

const FILE = path.join(process.cwd(), "data", "courses.json");
const useDb = () => Boolean(process.env.DATABASE_URL);

let sqlClient;
let ready;
async function sql() {
  if (!sqlClient) {
    const postgres = (await import("postgres")).default;
    sqlClient = postgres(process.env.DATABASE_URL, { max: 1, ssl: "require" });
  }
  return sqlClient;
}

async function readFileData() {
  return JSON.parse(await fs.readFile(FILE, "utf8"));
}
async function writeFileData(all) {
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
}

async function ensureDb() {
  if (!ready) {
    ready = (async () => {
      const db = await sql();
      await db`create table if not exists courses (
        id text primary key,
        slug text unique not null,
        title text not null,
        summary text not null,
        level text not null default 'Beginner',
        duration text not null default '',
        price integer,
        image text,
        published boolean not null default true,
        created_at timestamptz not null default now()
      )`;
      await db`create table if not exists lessons (
        id text primary key,
        course_id text not null references courses(id) on delete cascade,
        position integer not null default 0,
        title text not null,
        summary text not null default '',
        video_url text not null default '',
        duration text not null default '',
        is_preview boolean not null default false
      )`;
      const [{ count }] = await db`select count(*)::int as count from courses`;
      if (count === 0) {
        for (const c of await readFileData()) {
          await db`insert into courses (id, slug, title, summary, level, duration, price, image, published)
            values (${c.id}, ${c.slug}, ${c.title}, ${c.summary}, ${c.level}, ${c.duration || ""}, ${c.price ?? null}, ${c.image || null}, ${c.published})
            on conflict do nothing`;
          let pos = 0;
          for (const l of c.lessons || []) {
            await db`insert into lessons (id, course_id, position, title, summary, video_url, duration, is_preview)
              values (${randomUUID()}, ${c.id}, ${pos++}, ${l.title}, ${l.summary || ""}, ${l.videoUrl || ""}, ${l.duration || ""}, ${Boolean(l.isPreview)})`;
          }
        }
      }
    })().catch((e) => {
      ready = undefined;
      throw e;
    });
  }
  return ready;
}

const courseFromRow = (r) => ({
  id: r.id, slug: r.slug, title: r.title, summary: r.summary, level: r.level,
  duration: r.duration, price: r.price, image: r.image || "", published: r.published,
});
const lessonFromRow = (r) => ({
  id: r.id, courseId: r.course_id, position: r.position, title: r.title, summary: r.summary,
  videoUrl: r.video_url, duration: r.duration, isPreview: r.is_preview,
});

// Returns courses with their lessons. Pass { onlyPublished: true } for the public site.
export async function listCourses({ onlyPublished = false } = {}) {
  let courses;
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const cs = await db`select * from courses order by created_at asc, title asc`;
    const ls = await db`select * from lessons order by position asc`;
    courses = cs.map((c) => ({ ...courseFromRow(c), lessons: ls.filter((l) => l.course_id === c.id).map(lessonFromRow) }));
  } else {
    courses = (await readFileData()).map((c) => ({
      ...c,
      lessons: (c.lessons || []).map((l, i) => ({ id: l.id || `${c.id}-l${i}`, courseId: c.id, position: i, ...l })),
    }));
  }
  return onlyPublished ? courses.filter((c) => c.published) : courses;
}

export async function getCourseBySlug(slug, opts) {
  return (await listCourses(opts)).find((c) => c.slug === slug) || null;
}
export async function getCourseById(id) {
  return (await listCourses()).find((c) => c.id === id) || null;
}

async function uniqueSlug(title, ignoreId) {
  const base = slugify(title) || "course";
  const taken = new Set((await listCourses()).filter((c) => c.id !== ignoreId).map((c) => c.slug));
  let slug = base;
  let i = 2;
  while (taken.has(slug)) slug = `${base}-${i++}`;
  return slug;
}

export async function addCourse(data) {
  const id = randomUUID();
  const slug = await uniqueSlug(data.title);
  const c = { id, slug, title: data.title, summary: data.summary, level: data.level, duration: data.duration || "",
    price: data.price ?? null, image: data.image || "", published: Boolean(data.published) };
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`insert into courses (id, slug, title, summary, level, duration, price, image, published)
      values (${c.id}, ${c.slug}, ${c.title}, ${c.summary}, ${c.level}, ${c.duration}, ${c.price}, ${c.image || null}, ${c.published})`;
  } else {
    const all = await readFileData();
    all.push({ ...c, lessons: [] });
    await writeFileData(all);
  }
  return c;
}

export async function updateCourse(id, data) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const slug = await uniqueSlug(data.title, id);
    await db`update courses set slug = ${slug}, title = ${data.title}, summary = ${data.summary}, level = ${data.level},
      duration = ${data.duration || ""}, price = ${data.price ?? null}, image = ${data.image || null}, published = ${Boolean(data.published)}
      where id = ${id}`;
    return;
  }
  const all = await readFileData();
  const i = all.findIndex((c) => c.id === id);
  if (i >= 0) {
    all[i] = { ...all[i], ...data, slug: await uniqueSlug(data.title, id), price: data.price ?? null, published: Boolean(data.published) };
    await writeFileData(all);
  }
}

export async function deleteCourse(id) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`delete from courses where id = ${id}`;
    return;
  }
  await writeFileData((await readFileData()).filter((c) => c.id !== id));
}

export async function addLesson(courseId, data) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const [{ next }] = await db`select coalesce(max(position), -1) + 1 as next from lessons where course_id = ${courseId}`;
    await db`insert into lessons (id, course_id, position, title, summary, video_url, duration, is_preview)
      values (${randomUUID()}, ${courseId}, ${next}, ${data.title}, ${data.summary || ""}, ${data.videoUrl || ""}, ${data.duration || ""}, ${Boolean(data.isPreview)})`;
    return;
  }
  const all = await readFileData();
  const c = all.find((x) => x.id === courseId);
  if (!c) return;
  c.lessons = c.lessons || [];
  c.lessons.push({ id: randomUUID(), title: data.title, summary: data.summary || "", videoUrl: data.videoUrl || "", duration: data.duration || "", isPreview: Boolean(data.isPreview) });
  await writeFileData(all);
}

export async function updateLesson(courseId, lessonId, data) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`update lessons set title = ${data.title}, summary = ${data.summary || ""}, video_url = ${data.videoUrl || ""},
      duration = ${data.duration || ""}, is_preview = ${Boolean(data.isPreview)} where id = ${lessonId} and course_id = ${courseId}`;
    return;
  }
  const all = await readFileData();
  const c = all.find((x) => x.id === courseId);
  if (!c) return;
  c.lessons = (c.lessons || []).map((l, i) => {
    const lid = l.id || `${courseId}-l${i}`;
    return lid === lessonId ? { ...l, id: lid, title: data.title, summary: data.summary || "", videoUrl: data.videoUrl || "", duration: data.duration || "", isPreview: Boolean(data.isPreview) } : l;
  });
  await writeFileData(all);
}

export async function deleteLesson(courseId, lessonId) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`delete from lessons where id = ${lessonId} and course_id = ${courseId}`;
    return;
  }
  const all = await readFileData();
  const c = all.find((x) => x.id === courseId);
  if (!c) return;
  c.lessons = (c.lessons || []).filter((l, i) => (l.id || `${courseId}-l${i}`) !== lessonId);
  await writeFileData(all);
}
