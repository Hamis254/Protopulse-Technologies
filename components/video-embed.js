import { PlayCircle } from "lucide-react";
import { parseVideo } from "@/lib/video";

// Video holder: plays the lesson video, or shows a placeholder until a link is added.
export function VideoEmbed({ url, title }) {
  const video = parseVideo(url);
  if (!video) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 border bg-secondary text-muted-foreground">
        <PlayCircle className="h-12 w-12 text-primary/40" aria-hidden="true" />
        <p className="text-sm font-medium">Video coming soon</p>
      </div>
    );
  }
  if (video.kind === "file") {
    return <video className="aspect-video w-full border bg-black" controls preload="metadata" src={video.src} title={title} />;
  }
  return (
    <div className="aspect-video w-full border bg-black">
      <iframe
        src={video.src}
        title={title}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
