import { rssFeed } from "@/lib/feed";

export const dynamic = "force-static";

export function GET() {
  return rssFeed("fr");
}
