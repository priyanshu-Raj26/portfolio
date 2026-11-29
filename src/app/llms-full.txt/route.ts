import { profile } from "../../content";
import { renderProfileMarkdown } from "../../lib/content-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderProfileMarkdown(`${profile.name} — Full Profile`), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
