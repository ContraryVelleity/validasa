import { ScrollReveal as Reveal } from "@/components/anim";
import { Check, Cross, Arrow } from "@/components/icons";
import { Button, Badge, Separator } from "@/components/ui";
import Link from "next/link";

const langkah = [
  {
    judul: "Tentukan hipotesis rasa",
    isi: "Rumuskan rasa yang ditawarkan, segmen yang dituju, dan rentang harga yang mau diuji. Tanpa hipotesis, survei hanya jadi polling suka atau tidak yang sulit diputuskan.",
  },
  {
    judul: "Rancang survei",
    isi: "Pertanyaan dibuat singkat, fokus, dan mudah dijawab. Komponen wajibnya profil responden, pertanyaan rasa, pertanyaan harga, alasan, dan kesediaan mencoba. Pertanyaan yang menggiring dihindari.",
  },
  {
    judul: "Sebarkan ke target pasar",
    isi: "Survei disebar lewat kanal yang sudah dihuni calon pelanggan. Definisi target pasar ditentukan lebih dulu supaya respondennya tepat.",
  },
  {
    judul: "Kumpulkan respons",
    isi: "UMKM membuat, menyebar, dan memantau survei. Panel rasa menjawab jujur, memberi skor, menulis alasan, dan menyebut ekspektasi harga.",
  },
  {
    judul: "Baca data dengan format FIT",
    isi: "Temuan menjawab apa yang paling sering muncul. Interpretasi menjawab maknanya. Tindakan menjawab langkah berikutnya. Prinsipnya sederhana: tidak ada laporan tanpa tindakan.",
  },
  {
    judul: "Putuskan di gerbang keputusan",
    isi: "Lanjut ke produksi terbatas kalau mayoritas target pasar tertarik. Sesuaikan satu variabel kalau keluhan yang sama muncul berulang. Batalkan dan ganti konsep kalau penolakannya konsisten.",
  },
  {
    judul: "Ulangi dan rawat",
    isi: "Validasi bukan kegiatan sekali jalan. Setelah produksi terbatas, survei diulang untuk menilai apa yang disukai setelah mencoba, apa yang membuat pelanggan kembali, dan apa yang membuat mereka tidak kembali.",
  },
];

const loop = ["Uji rasa", "Baca data", "Produksi terbatas", "Dengar komunitas", "Ukur ulang", "Uji lagi"];

const banding = [
  ["Polling Instagram atau WhatsApp", "Respondennya pengikut yang bisa jadi sungkan menilai negatif. Pertanyaannya terlalu singkat, tidak ada alasan, dan siapa yang menjawab tidak terkontrol."],
  ["Tanya keluarga atau teman dekat", "Bias kedekatan. Mereka cenderung menjaga perasaan, jadi nilai negatif jarang muncul."],
  ["Tester gratis di tempat", "Cocok untuk melihat reaksi spontan, tetapi sampelnya kecil dan tidak terstruktur."],
  ["Langsung jual", "Ini bukan validasi. Kerugian bahan baku baru ketahuan setelah produk jadi."],
];

export default function CaraKerja() {
  return (
    <>
      <section className="section section--tight" style={{ borderBottom: "1px solid var(--color-rule)" }}>
        <div className="container">
          <Reveal>
            <Badge variant="hangat">Cara kerja</Badge>
            <h1 className="display-s" style={{ marginTop: "var(--space-lg)", maxWidth: "18ch" }}>
              Dari hipotesis jadi keputusan.
            </h1>
            <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
              VALIDASA memakai tujuh langkah yang berujung pada satu keputusan yang jelas.
              Bedanya dengan polling biasa ada pada responden, pertanyaannya, dan hasil yang
              harus berakhir pada tindakan.
            </p>
            <div className="hero__actions">
              <Link href="/daftar"><Button size="lg">Mulai validasi <Arrow /></Button></Link>
              <Link href="/bukti-survei"><Button variant="secondary" size="lg">Lihat bukti survei</Button></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-head">Tujuh langkah yang berurutan.</h2>
          <ol className="ruled" style={{ listStyle: "none", margin: "var(--space-2xl) 0 0", padding: 0 }}>
            {langkah.map((l, i) => (
              <li key={l.judul} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-xl)", alignItems: "start" }}>
                <span className="num-big" style={{ color: "var(--color-accent)", minWidth: "2.2ch" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="title" style={{ fontSize: "1.5rem" }}>{l.judul}</h3>
                  <p className="muted" style={{ marginTop: "var(--space-xs)", maxWidth: "68ch" }}>{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-ink)", color: "var(--color-paper)" }}>
        <div className="container">
          <h2 className="section-head" style={{ color: "var(--color-paper)", maxWidth: "24ch" }}>
            Format FIT: temuan, interpretasi, tindakan.
          </h2>
          <div className="grid-3" style={{ marginTop: "var(--space-2xl)" }}>
            {[["Temuan", "Menjawab apa yang paling sering muncul dari respons."],
              ["Interpretasi", "Menjawab apa makna pola itu bagi bisnis."],
              ["Tindakan", "Menjawab apa yang dilakukan berikutnya."]].map(([k, v], i) => (
              <div key={k} style={{ borderTop: "2px solid var(--color-accent)", paddingTop: "var(--space-lg)" }}>
                <div className="figure" style={{ color: "var(--color-accent-soft)" }}>{String(i + 1).padStart(2, "0")}</div>
                <h3 className="title" style={{ color: "var(--color-paper)", marginTop: "var(--space-xs)" }}>{k}</h3>
                <p style={{ color: "color-mix(in oklab, var(--color-paper) 72%, transparent)", marginTop: "var(--space-xs)", fontSize: "var(--text-sm)" }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--space-2xl)" }}>
            <div className="notebook" style={{ background: "var(--color-paper-2)", color: "var(--color-ink)" }}>
              <div className="notebook__head">
                <span className="notebook__kind"><span className="notebook__dot" /> Gerbang keputusan</span>
                <span className="notebook__time">3 hasil</span>
              </div>
              <div className="notebook__foot">
                <div className="stepkey stepkey--go">Lanjut ke produksi terbatas</div>
                <div className="stepkey stepkey--adjust">Sesuaikan satu variabel</div>
                <div className="stepkey stepkey--stop">Batalkan dan ganti konsep</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-head">Kenapa bukan polling biasa.</h2>
          <ul className="ruled" style={{ listStyle: "none", margin: "var(--space-2xl) 0 0", padding: 0 }}>
            {banding.map(([k, v]) => (
              <li key={k} style={{ display: "flex", gap: "var(--space-md)" }}>
                <span style={{ color: "var(--color-muted)", marginTop: 2, flexShrink: 0 }}><Cross /></span>
                <span>
                  <span className="title" style={{ fontSize: "1.25rem" }}>{k}</span>
                  <p className="muted" style={{ margin: "var(--space-2xs) 0 0", maxWidth: "72ch" }}>{v}</p>
                </span>
              </li>
            ))}
          </ul>
          <Separator strong className="my-12" />
          <div className="split">
            <div>
              <h2 className="section-head">Loop yang terus berjalan.</h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
                Setiap respons pelanggan jadi bahan keputusan, bukan sekadar angka penjualan.
                Setelah produksi terbatas, lingkarannya berputar lagi.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)", alignContent: "start" }}>
              {loop.map((l, i) => (
                <span key={l} className="chip" style={{ fontSize: "var(--text-md)", padding: "var(--space-sm) var(--space-md)" }}>
                  <span className="figure" style={{ color: "var(--color-accent)" }}>{i + 1}</span> {l}
                </span>
              ))}
            </div>
          </div>
          <div style={{ marginTop: "var(--space-2xl)", display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
            <Link href="/daftar"><Button size="lg">Coba buat survei <Arrow /></Button></Link>
            <Link href="/tentang"><Button variant="secondary" size="lg">Kenali VALIDASA</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}