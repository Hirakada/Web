import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }

  const locale =
    typeof body === "object" &&
    body !== null &&
    "locale" in body &&
    Reflect.get(body, "locale") === "id"
      ? "id"
      : "en";

  const response = NextResponse.json({ locale });
  response.cookies.set("hirakada-blog-language", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}
