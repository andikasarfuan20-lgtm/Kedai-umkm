import { revalidatePath } from "next/cache";
import sql, { ensureTable } from "../lib/db.js";

// Halaman selalu mengambil data terbaru dari database.
export const dynamic = "force-dynamic";

// ====== UBAH BAGIAN INI ======
const NAMA_USAHA = "Kedai Minuman/Makanan manis";
const TAGLINE = "Camilan rumahan dari Jaksel.";
const NAMA_MAHASISWA = "[Andika Arief Sarfuan]";
const NIM = "[241011700949]";
// =============================

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

async function tambahProduk(formData) {
  "use server";
  const nama = String(formData.get("nama") || "").trim();
  const harga = Number(formData.get("harga"));
  const deskripsi = String(formData.get("deskripsi") || "").trim();

  if (!nama || !Number.isInteger(harga) || harga < 0) return;

  await ensureTable();
  await sql`
    INSERT INTO produk (nama, harga, deskripsi)
    VALUES (${nama}, ${harga}, ${deskripsi || null})
  `;
  revalidatePath("/");
}

export default async function Home() {
  let produk = [];
  let galat = null;

  try {
    await ensureTable();
    produk = await sql`
      SELECT id, nama, harga, deskripsi FROM produk ORDER BY id DESC
    `;
  } catch (e) {
    galat = "Database belum terhubung. Periksa environment variable di Vercel.";
  }

  return (
    <main className="halaman">
      <header className="kepala">
        <p className="label">Katalog produk</p>
        <h1>{NAMA_USAHA}</h1>
        <p className="tagline">{TAGLINE}</p>
      </header>

      <div className="grid">
        <section className="kartu form-kartu" aria-labelledby="judul-form">
          <h2 id="judul-form">Tambah produk</h2>
          <p className="catatan">Data disimpan ke database Postgres.</p>

          <form action={tambahProduk}>
            <label htmlFor="nama">Nama produk</label>
            <input id="nama" name="nama" placeholder="Contoh: Kopi Tubruk" required />

            <label htmlFor="harga">Harga (Rp)</label>
            <input
              id="harga"
              name="harga"
              type="number"
              min="0"
              step="1"
              placeholder="15000"
              required
            />

            <label htmlFor="deskripsi">Deskripsi</label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              rows="3"
              placeholder="Keterangan singkat produk"
            />

            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section aria-labelledby="judul-daftar">
          <div className="baris-judul">
            <h2 id="judul-daftar">Daftar produk</h2>
            <span className="catatan">{produk.length} produk</span>
          </div>

          {galat && <p className="galat" role="alert">{galat}</p>}

          {!galat && produk.length === 0 && (
            <p className="kosong">
              Belum ada produk. Isi formulir di samping untuk menambahkan produk pertama.
            </p>
          )}

          {produk.length > 0 && (
            <ul className="daftar">
              {produk.map((p) => (
                <li key={p.id}>
                  <div>
                    <strong>{p.nama}</strong>
                    {p.deskripsi && <p>{p.deskripsi}</p>}
                  </div>
                  <span className="harga">{rupiah(p.harga)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <footer className="kaki">
  <span>
    Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}
  </span>
  <span>Tugas Cloud Computing, di-deploy di Vercel</span>
  <span>Preview Deployment - Branch fitur-footer</span>
</footer>
    </main>
  );
}
