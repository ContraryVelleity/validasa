import { ScrollReveal as Reveal } from "@/components/gsap";
import { Arrow, Check, IconDrop, IconGauge, IconChat } from "@/components/icons";
import { Button, Badge, Separator } from "@/components/ui";
import Link from "next/link";

const masalah = [
  ["Rugi bahan baku", "Produk dibuat sebelum tahu apakah pasarnya mau. Kerugiannya baru ketahuan setelah bahan terlanjur dibeli."],
  ["Bisnis stagnan", "Tumbuhnya datar, respons pelanggan menurun, dan keputusan masih mengulang pola lama. Bisnis jalan, tetapi tidak lagi bergerak."],
  ["Validasi terlewat", "Data pelanggan tidak cukup untuk membaca pola, jadi keputusan diambil dari asumsi."],
];

const kataKunci = [
  ["Arah", "Menentukan mau dibawa ke mana produk sebelum sumber daya habis."],
  ["Data", "Membaca perubahan perilaku pelanggan, bukan menebaknya."],
  ["Adaptasi", "Mengubah satu hal saat pola berubah, lalu menguji lagi."],
];

const komponen = [
  "Pahami pasar lewat survei",
  "Bangun nilai lewat produk",
  "Uji cepat lewat eksperimen",
  "Rawat relasi lewat komunitas",
  "Ukur ulang lewat data",
];

export default function Tentang() {
  return (
    <>
      <section className="section section--tight" style={{ borderBottom: "1px solid var(--color-rule)" }}>
        <div className="container">
          <Reveal>
            <Badge variant="hangat">Tentang</Badge>
            <h1 className="display-s" style={{ marginTop: "var(--space-lg)", maxWidth: "20ch" }}>
              Kenapa VALIDASA ada.
            </h1>
            <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
              Banyak bisnis F&B tutup bukan karena rasanya jelek, tetapi karena diproduksi
              sebelum tahu apa yang pasar mau. VALIDASA lahir dari persoalan itu.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2 className="section-head">Tiga hal yang bikin bisnis jalan di tempat.</h2>
            <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
              Ketiganya saling mengunci. Kurang validasi bikin inovasi takut-takutan,
              kompetisi makin rapat, dan usaha jadi tidak adaptif.
            </p>
          </Reveal>
          <ul className="ruled" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {masalah.map(([k, v]) => (
              <li key={k}>
                <div className="title" style={{ fontSize: "1.25rem" }}>{k}</div>
                <p className="muted" style={{ margin: "var(--space-2xs) 0 0", maxWidth: "54ch" }}>{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-ink)", color: "var(--color-paper)" }}>
        <div className="container">
          <h2 className="section-head" style={{ color: "var(--color-paper)", maxWidth: "26ch" }}>
            Strategi bertahan berarti memilih sebelum sumber daya habis.
          </h2>
          <div className="grid-3" style={{ marginTop: "var(--space-2xl)" }}>
            {kataKunci.map(([k, v], i) => (
              <div key={k} style={{ borderTop: "2px solid var(--color-accent)", paddingTop: "var(--space-lg)" }}>
                <div className="figure" style={{ color: "var(--color-accent)" }}>{String(i + 1).padStart(2, "0")}</div>
                <h3 className="title" style={{ color: "var(--color-paper)", marginTop: "var(--space-xs)" }}>{k}</h3>
                <p style={{ color: "color-mix(in oklab, var(--color-paper) 72%, transparent)", marginTop: "var(--space-xs)", fontSize: "var(--text-sm)" }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-head">Lima komponen yang saling menguatkan.</h2>
          <div className="split" style={{ marginTop: "var(--space-2xl)" }}>
            <ul className="ruled" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {komponen.map((k) => (
                <li key={k} style={{ display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
                  <span style={{ color: "var(--color-green)", flexShrink: 0 }}><Check size={20} /></span>
                  <span className="title" style={{ fontSize: "1.125rem" }}>{k}</span>
                </li>
              ))}
            </ul>
            <div>
              <div className="notebook" style={{ background: "var(--color-sheet)" }}>
                <div className="notebook__head">
                  <span className="notebook__kind"><span className="notebook__dot" /> Posisi VALIDASA</span>
                </div>
                <div style={{ padding: "var(--space-lg)" }}>
                  {[["Bukan marketplace", "VALIDASA tidak menjual produkmu ke pembeli."],
                    ["Bukan kasir", "VALIDASA tidak mengurus transaksi atau pembayaran."],
                    ["Bukan formulir survei umum", "Pertanyaannya terstruktur soal rasa, dan hasilnya berujung keputusan."]].map(([k, v]) => (
                    <div key={k} style={{ marginBottom: "var(--space-lg)" }}>
                      <div className="title" style={{ fontSize: "1.0625rem" }}>{k}</div>
                      <p className="muted" style={{ margin: "var(--space-2xs) 0 0", fontSize: "var(--text-sm)" }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: "var(--color-accent-soft)", borderTop: "1px solid var(--color-rule)" }}>
        <div className="container">
          <div className="split" style={{ alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
                <Badge variant="aktif"><IconDrop size={16} /> Rasa</Badge>
                <Badge variant="aktif"><IconGauge size={16} /> Harga</Badge>
                <Badge variant="aktif"><IconChat size={16} /> Konsep</Badge>
              </div>
              <h2 className="section-head" style={{ marginTop: "var(--space-lg)", maxWidth: "22ch" }}>
                Sedang dalam validasi lanjutan.
              </h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
                Kami membangun fondasi, menguji alur dan adopsi pada calon pengguna, lalu
                membuka kolaborasi untuk pengembangan berkelanjutan.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              <Link href="/daftar"><Button size="lg">Buat akun gratis <Arrow /></Button></Link>
              <Link href="/bukti-survei"><Button variant="secondary" size="lg">Baca bukti survei</Button></Link>
              <Separator className="my-2" />
              <p className="muted text-sm">
                Butuh bicara langsung? Hubungi halo@validasa.id atau WhatsApp 0851-2360-7432.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}