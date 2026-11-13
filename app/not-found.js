import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">That page does not exist or has moved. Try the shop or the project ideas instead.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild><Link href="/shop">Go to the shop</Link></Button>
        <Button asChild variant="outline"><Link href="/projects">Project ideas</Link></Button>
      </div>
    </div>
  );
}
