import postgres from "postgres";

// Vercel + Neon/Supabase mengisi salah satu variabel ini secara otomatis.
// Kredensial TIDAK ditulis di kode, hanya dibaca dari environment variable.
const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL;

if (!connectionString) {
  throw new Error(
    "Environment variable DATABASE_URL belum diatur. Hubungkan database di Vercel (menu Storage)."
  );
}

// prepare:false dibutuhkan agar kompatibel dengan connection pooler (Neon / Supabase).
// max:1 karena di serverless setiap fungsi hanya perlu satu koneksi.
const sql = postgres(connectionString, {
  ssl: "require",
  prepare: false,
  max: 1,
});

export async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS produk (
      id SERIAL PRIMARY KEY,
      nama TEXT NOT NULL,
      harga INTEGER NOT NULL CHECK (harga >= 0),
      deskripsi TEXT,
      dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export default sql;
