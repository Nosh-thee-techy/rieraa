import { connection } from "next/server";

export async function GET() {
  await connection();
  return Response.json({
    ok: true,
    service: "alma-elma-aetheris-hub",
    database: "none",
    timestamp: new Date().toISOString(),
  });
}
