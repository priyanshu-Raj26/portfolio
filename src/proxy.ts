import { NextResponse, type NextRequest } from "next/server";
import { renderAboutMarkdown } from "./lib/content-markdown";

function acceptsMarkdown(accept: string | null): boolean {
  return Boolean(
    accept?.split(",").some((mediaType) => {
      const [type, ...parameters] = mediaType.trim().split(";");
      if (type.toLowerCase() !== "text/markdown") {
        return false;
      }

      const quality = parameters.find((parameter) =>
        parameter.trim().toLowerCase().startsWith("q="),
      );
      return !quality || Number(quality.trim().slice(2)) > 0;
    }),
  );
}

export function proxy(request: NextRequest) {
  if (new URL(request.url).pathname !== "/") {
    return NextResponse.next();
  }

  if (acceptsMarkdown(request.headers.get("accept"))) {
    return new Response(renderAboutMarkdown(), {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
