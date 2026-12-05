import { buildSignLanguagePreview, parseSignLanguageBody } from "@/lib/sign-language";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const parsed = parseSignLanguageBody(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const preview = buildSignLanguagePreview(parsed.value);
  const avatarKey = process.env.SIGN_AVATAR_API_KEY;

  return Response.json({
    ...preview,
    avatarServiceConfigured: Boolean(avatarKey && avatarKey.trim().length > 0),
  });
}
