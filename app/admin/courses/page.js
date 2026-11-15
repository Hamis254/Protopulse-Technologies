import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { adminUrl } from "@/lib/admin-path";
import { listCourses } from "@/lib/courses-store";
import { formatKES } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminShell, selectClass } from "@/components/admin-shell";
import { AdminLogin } from "@/components/admin-login";
import { addCourseAction, deleteCourseAction } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin courses", robots: { index: false, follow: false } };

export default async function AdminCoursesPage({ searchParams }) {
  const sp = await searchParams;
  if (!(await isAdmin())) return <AdminLogin error={sp?.error} />;
  const courses = await listCourses();

  return (
    <AdminShell active="courses" title="Academy courses" subtitle={`${courses.length} courses`} message={sp?.message}>
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add a course</CardTitle>
            <CardDescription>Add lessons and videos after creating it.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={addCourseAction} className="space-y-4">
              <div className="space-y-2"><Label>Title</Label><Input name="title" required placeholder="Arduino Programming from Zero" /></div>
              <div className="space-y-2"><Label>Summary</Label><Textarea name="summary" required placeholder="What students will learn" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Level</Label>
                  <select name="level" className={selectClass} defaultValue="Beginner">
                    <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                  </select>
                </div>
                <div className="space-y-2"><Label>Duration</Label><Input name="duration" placeholder="5 weeks" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label>Price (KES, optional)</Label><Input name="price" type="number" min="0" step="1" /></div>
                <div className="space-y-2"><Label>Cover image link</Label><Input name="image" type="url" placeholder="https://..." /></div>
              </div>
              <label className="flex items-center gap-2 py-2 text-sm"><input type="checkbox" name="published" defaultChecked className="h-4 w-4" /> Published (visible on the site)</label>
              <Button type="submit" className="w-full">Add course</Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid min-w-0 gap-3">
          {courses.map((c) => (
            <section key={c.id} className="min-w-0 border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="break-words font-medium">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.level} · {c.duration || "no duration"} · {c.lessons.length} lessons · {c.lessons.filter((l) => l.videoUrl).length} with video</p>
                  <p className="mt-1 font-mono text-sm">{formatKES(c.price) || "Price on request"}</p>
                </div>
                <Badge variant={c.published ? "secondary" : "destructive"}>{c.published ? "Published" : "Draft"}</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild size="sm"><Link href={adminUrl(`/courses/${c.id}`)}>Edit course and lessons</Link></Button>
                <form action={deleteCourseAction}>
                  <input type="hidden" name="id" value={c.id} />
                  <Button size="sm" variant="destructive" type="submit">Delete</Button>
                </form>
              </div>
            </section>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
