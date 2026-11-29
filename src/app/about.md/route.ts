import { renderAboutMarkdown } from "../../lib/content-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderAboutMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
