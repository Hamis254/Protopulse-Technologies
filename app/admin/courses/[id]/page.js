import Link from "next/link";
import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { adminUrl } from "@/lib/admin-path";
import { getCourseById } from "@/lib/courses-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminShell, selectClass } from "@/components/admin-shell";
import { AdminLogin } from "@/components/admin-login";
import {
  updateCourseAction, addLessonAction, updateLessonAction, deleteLessonAction,
} from "../../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin course", robots: { index: false, follow: false } };

function LessonFields({ l }) {
  return (
    <div className="space-y-3">
      <div className="space-y-2"><Label>Lesson title</Label><Input name="title" required defaultValue={l?.title} placeholder="Digital input and output" /></div>
      <div className="space-y-2"><Label>Short description (optional)</Label><Textarea name="summary" defaultValue={l?.summary} /></div>
      <div className="space-y-2">
        <Label>Video link (YouTube, Vimeo or .mp4)</Label>
        <Input name="videoUrl" type="url" defaultValue={l?.videoUrl} placeholder="https://www.youtube.com/watch?v=..." />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2"><Label>Duration</Label><Input name="duration" defaultValue={l?.duration} placeholder="12 min" /></div>
        <label className="flex items-end gap-2 pb-2 text-sm"><input type="checkbox" name="isPreview" defaultChecked={l?.isPreview} className="h-4 w-4" /> Free preview</label>
      </div>
    </div>
  );
}

export default async function AdminCoursePage({ params, searchParams }) {
  const sp = await searchParams;
  if (!(await isAdmin())) return <AdminLogin error={sp?.error} />;
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) notFound();

  return (
    <AdminShell active="courses" title={course.title} subtitle={`${course.lessons.length} lessons`} message={sp?.message}>
      <p className="mb-6 text-sm"><Link className="underline underline-offset-4" href={adminUrl("/courses")}>Back to all courses</Link></p>
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <div className="space-y-8">
          <Card className="h-fit">
            <CardHeader><CardTitle>Course details</CardTitle></CardHeader>
            <CardContent>
              <form action={updateCourseAction} className="space-y-4">
                <input type="hidden" name="id" value={course.id} />
                <div className="space-y-2"><Label>Title</Label><Input name="title" required defaultValue={course.title} /></div>
                <div className="space-y-2"><Label>Summary</Label><Textarea name="summary" required defaultValue={course.summary} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Level</Label>
                    <select name="level" className={selectClass} defaultValue={course.level}>
                      <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                    </select>
                  </div>
                  <div className="space-y-2"><Label>Duration</Label><Input name="duration" defaultValue={course.duration} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2"><Label>Price (KES)</Label><Input name="price" type="number" min="0" step="1" defaultValue={course.price ?? ""} /></div>
                  <div className="space-y-2"><Label>Cover image link</Label><Input name="image" type="url" defaultValue={course.image} /></div>
                </div>
                <label className="flex items-center gap-2 py-2 text-sm"><input type="checkbox" name="published" defaultChecked={course.published} className="h-4 w-4" /> Published</label>
                <Button type="submit" className="w-full">Save course</Button>
              </form>
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Add a lesson</CardTitle>
              <CardDescription>Leave the video link empty to show a &ldquo;Video coming soon&rdquo; holder.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={addLessonAction} className="space-y-4">
                <input type="hidden" name="courseId" value={course.id} />
                <LessonFields />
                <Button type="submit" className="w-full">Add lesson</Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="grid min-w-0 content-start gap-3">
          {course.lessons.map((l, i) => (
            <section key={l.id} className="min-w-0 border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="break-words font-medium">{i + 1}. {l.title}</p>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Badge variant={l.videoUrl ? "secondary" : "outline"}>{l.videoUrl ? "Video added" : "No video yet"}</Badge>
                  {l.isPreview && <Badge variant="gold">Free preview</Badge>}
                </div>
              </div>
              <details className="mt-3 border-t pt-3">
                <summary className="cursor-pointer text-sm font-medium">Edit lesson and video</summary>
                <form action={updateLessonAction} className="mt-4 space-y-4">
                  <input type="hidden" name="courseId" value={course.id} />
                  <input type="hidden" name="lessonId" value={l.id} />
                  <LessonFields l={l} />
                  <Button type="submit">Save lesson</Button>
                </form>
                <form action={deleteLessonAction} className="mt-3">
                  <input type="hidden" name="courseId" value={course.id} />
                  <input type="hidden" name="lessonId" value={l.id} />
                  <Button type="submit" variant="destructive" size="sm">Delete lesson</Button>
                </form>
              </details>
            </section>
          ))}
          {course.lessons.length === 0 && <p className="border border-dashed p-6 text-center text-sm text-muted-foreground">No lessons yet. Add the first one.</p>}
        </div>
      </div>
    </AdminShell>
  );
}
