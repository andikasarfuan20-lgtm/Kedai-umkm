import "./globals.css";

export const metadata = {
  title: "Kedai Kopi Senja | Katalog Produk",
  description: "Katalog produk UMKM. Tugas Cloud Computing, di-deploy di Vercel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
