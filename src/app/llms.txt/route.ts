import { renderLlmsIndex } from "../../lib/content-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderLlmsIndex(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
