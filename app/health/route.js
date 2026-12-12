import sql from "../../lib/db.js";

export const dynamic = "force-dynamic";

// Cek kesehatan aplikasi + koneksi ke database.
export async function GET() {
  try {
    await sql`SELECT 1`;
    return Response.json({
      status: "ok",
      database: "connected",
      waktu: new Date().toISOString(),
    });
  } catch (err) {
    return Response.json(
      { status: "error", database: "disconnected" },
      { status: 500 }
    );
  }
}

