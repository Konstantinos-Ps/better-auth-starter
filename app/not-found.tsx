import Link from "next/link";
import { getSEOTags } from "@/lib/seo";
import { config } from "@/config";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export const metadata = getSEOTags({
  title: `Not Found | ${config.appName}`,
});

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-5 px-5 text-center">
      <AlertCircle className="h-10 w-10 text-destructive" />
      <h2>404 Not Found</h2>
      <Button>
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
