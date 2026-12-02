import ContourMap from "@/components/ContourMap";
import { ScrollReveal as Reveal, SplitReveal, HeroEntrance } from "@/components/anim";
import { Arrow, IconDrop, IconTag, IconChat } from "@/components/icons";
import { Button, Badge } from "@/components/ui";
import { AppFrame, QuestionMock, CompareMock, ScoreMock, StepsMock, DecisionMock, ResultMock, PanelMock } from "@/components/product-ui";

const akarMasalah = [
  ["Jual sebelum rasa dan kebutuhan diuji", "Langsung produksi, lalu rugi bahan baku baru ketahuan setelah barang jadi."],
  ["Validasi terlewat", "Data pelanggan tidak cukup untuk membaca pola, jadi keputusan jalan di tempat."],
  ["Keputusan dari asumsi", "Pola lama terus diulang padahal perilaku pasar sudah berubah."],
];

const mekanisme = [
  ["Responden yang tepat", "Target pasar, bukan keluarga atau pengikut yang sungkan menilai negatif."],
  ["Pertanyaan netral dan spesifik", "Bukan 'enak, kan?', tetapi rasa yang dicari, ekspektasi, harga wajar, dan alasannya."],
  ["Kuantitatif sekaligus kualitatif", "Pola lewat pilihan dan skor, alasan lewat cerita."],
  ["Jumlah cukup dan konsisten", "Pola muncul berulang, bukan satu suara yang mendominasi."],
  ["Hasil jadi keputusan", "Laporan tidak berhenti di grafik, tetapi berakhir di lanjut, sesuaikan, atau batalkan."],
];

const tigaValidasi = [
  [IconDrop, "Validasi rasa", "Apakah konsep rasa ini dicari dan dipahami target pasar, bukan sekadar dianggap menarik."],
  [IconTag, "Validasi harga", "Berapa harga yang menurut target pasar wajar untuk rasa tersebut."],
  [IconChat, "Validasi konsep", "Apakah target pasar benar-benar mau mencoba, bukan hanya memuji."],
];

const tujuhLangkah = [
  ["Tentukan hipotesis rasa", "Rumuskan rasa yang ditawarkan, segmen yang dituju, dan rentang harga yang diuji."],
  ["Rancang survei", "Pertanyaan singkat dan fokus: profil responden, rasa, harga, alasan, dan kesediaan mencoba."],
  ["Sebarkan ke target pasar", "Pakai kanal yang sudah dihuni calon pelanggan setelah target pasar didefinisikan."],
  ["Kumpulkan respons", "UMKM membuat dan memantau survei. Panel rasa menjawab jujur beserta skor dan alasannya."],
  ["Baca data dengan format FIT", "Temuan, Interpretasi, lalu Tindakan. Tidak ada laporan tanpa tindakan."],
  ["Putuskan di gerbang keputusan", "Lanjut, sesuaikan satu variabel, atau batalkan dan ganti konsep."],
  ["Ulangi dan rawat", "Setelah produksi terbatas, survei diulang untuk menilai alasan kembali dan tidak kembali."],
];

function DecisionCard() {
  const rows = [
    ["Lanjut ke produksi terbatas", "Mayoritas target pasar tertarik, alasannya konsisten, dan harga wajar terasa masuk akal."],
    ["Sesuaikan satu variabel", "Minat ada, tetapi ada keluhan berulang soal rasa, harga, atau konsep. Ubah satu, lalu uji lagi."],
    ["Batalkan dan ganti konsep", "Penolakan konsisten dan tidak ada segmen yang jelas mau membeli."],
  ];
  return (
    <div className="notebook" role="figure" aria-label="Gerbang keputusan VALIDASA">
      <div className="notebook__head">
        <span className="notebook__kind"><span className="notebook__dot" /> Gerbang keputusan</span>
        <span className="notebook__time">3 hasil</span>
      </div>
      <div style={{ padding: "var(--space-xs) var(--space-lg)" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "var(--space-lg)" }}>
          {rows.map(([k, v]) => (
            <li key={k}>
              <div className="title" style={{ fontSize: "1.0625rem" }}>{k}</div>
              <p className="muted" style={{ margin: "var(--space-2xs) 0 0", fontSize: "var(--text-sm)", maxWidth: "42ch" }}>{v}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="notebook__foot">
        <div className="stepkey stepkey--go">Lanjut</div>
        <div className="stepkey stepkey--adjust">Sesuaikan</div>
        <div className="stepkey stepkey--stop">Batalkan</div>
      </div>
    </div>
  );
}

/** Daftar poin ringkas tanpa garis (dipisah ruang), semua rata garis kiri. */
function Poin({ items }: { items: string[][] }) {
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "var(--space-md)" }}>
      {items.map(([k, v]) => (
        <li key={k}>
          <div className="title" style={{ fontSize: "1.125rem" }}>{k}</div>
          <p className="muted" style={{ margin: "var(--space-2xs) 0 0", maxWidth: "52ch" }}>{v}</p>
        </li>
      ))}
    </ul>
  );
}

/** Section fitur: teks di kolom 1–6, app-frame di kolom 7–12, setinggi satu layar. */
function Feature({ id, h = 1, dark, band, frame, children }: {
  id?: string; h?: number; dark?: boolean; band?: boolean; frame: React.ReactNode; children: React.ReactNode;
}) {
  const style: React.CSSProperties = { ["--h" as never]: h } as React.CSSProperties;
  if (dark) Object.assign(style, { background: "var(--color-ink)", color: "var(--color-paper)" });
  else if (band) Object.assign(style, { background: "var(--color-paper-2)" });
  return (
    <section className="section" id={id} style={style}>
      <div className="wrap">
        <div className="grid">
          <div className="col-text">{children}</div>
          <div className="col-visual">{frame}</div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <ContourMap />
        <div className="wrap hero__grid">
          <HeroEntrance>
            <span className="hero__tag" data-hero><span className="notebook__dot" /> Survei menjadi keputusan</span>
            <SplitReveal as="h1" className="display" style={{ marginTop: "var(--space-lg)" }}>Rasa yang dibaca, bukan ditebak.</SplitReveal>
            <p className="lead" data-hero style={{ marginTop: "var(--space-lg)" }}>
              Laboratorium validasi citarasa untuk UMKM F&B. Uji rasa, harga, dan konsep ke
              target pasar sebelum biaya produksi massal membengkak.
            </p>
            <p className="label" data-hero style={{ marginTop: "var(--space-md)" }}>
              Bukan marketplace. Bukan kasir. Bukan formulir survei umum.
            </p>
            <div className="hero__actions" data-hero>
              <Button href="/daftar" size="lg">Mulai validasi sekarang <Arrow /></Button>
              <Button href="/cara-kerja" variant="secondary" size="lg">Lihat cara kerja</Button>
            </div>
          </HeroEntrance>
          <Reveal delay={0.12}>
            <DecisionCard />
          </Reveal>
        </div>
      </section>

      {/* MASALAH */}
      <Feature frame={<AppFrame title="isi-survei" sub="10 pertanyaan"><QuestionMock /></AppFrame>}>
        <h2 className="section-head">Viral belum tentu bertahan.</h2>
        <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
          Viral hanya menarik perhatian. Perhatian tidak otomatis jadi keberlanjutan kalau
          pasar tidak dibaca terus. Banyak bisnis F&B digital justru tutup setelah ramai dibicarakan.
        </p>
        <div style={{ marginTop: "var(--space-2xl)" }}><Poin items={akarMasalah} /></div>
      </Feature>

      {/* CARA LAMA vs VALIDASA */}
      <Feature band frame={<AppFrame title="metode" sub="banding"><CompareMock /></AppFrame>}>
        <h2 className="section-head">Cara lama vs cara VALIDASA.</h2>
        <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
          Bedanya bukan lebih banyak promosi, melainkan mengubah cara membuat keputusan.
        </p>
        <div style={{ marginTop: "var(--space-2xl)" }}><Poin items={mekanisme} /></div>
      </Feature>

      {/* TIGA VALIDASI */}
      <Feature frame={<AppFrame title="panel rasa" sub="skor dimensi"><ScoreMock /></AppFrame>}>
        <h2 className="section-head">Tiga hal yang kami uji.</h2>
        <div style={{ marginTop: "var(--space-lg)", display: "grid", gap: "var(--space-lg)" }}>
          {tigaValidasi.map(([Icon, k, v]) => {
            const I = Icon as typeof IconDrop;
            return (
              <div key={k as string}>
                <span className="insight__icon"><I /></span>
                <div className="insight__title" style={{ marginTop: "var(--space-sm)" }}>{k as string}</div>
                <p className="insight__body" style={{ marginTop: "var(--space-2xs)" }}>{v as string}</p>
              </div>
            );
          })}
        </div>
      </Feature>

      {/* TUJUH LANGKAH */}
      <Feature dark frame={<AppFrame title="buat survei" sub="wizard"><StepsMock /></AppFrame>}>
        <h2 className="section-head" style={{ color: "var(--color-paper)" }}>Tujuh langkah, satu keputusan.</h2>
        <p className="lead" style={{ marginTop: "var(--space-lg)", color: "color-mix(in oklab, var(--color-paper) 78%, transparent)" }}>
          Validasi tidak berhenti di angka, tetapi berakhir pada tindakan.
        </p>
        <ol style={{ listStyle: "none", margin: "var(--space-lg) 0 0", padding: 0, display: "grid", gap: "var(--space-xs)" }}>
          {tujuhLangkah.map(([k], i) => (
            <li key={k} style={{ display: "flex", gap: "var(--space-md)", alignItems: "baseline" }}>
              <span className="figure" style={{ color: "var(--color-accent-soft)", flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
              <span className="title" style={{ color: "var(--color-paper)", fontSize: "1.0625rem" }}>{k}</span>
            </li>
          ))}
        </ol>
        <div style={{ marginTop: "var(--space-2xl)" }}>
          <Button href="/cara-kerja" variant="secondary" size="lg">Baca alur lengkapnya</Button>
        </div>
      </Feature>

      {/* LAPORAN */}
      <Feature frame={<AppFrame title="laporan FIT" sub="keputusan"><DecisionMock /></AppFrame>}>
        <h2 className="section-head">Laporan yang berakhir pada tindakan.</h2>
        <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
          Setiap hasil disusun sebagai Temuan, Interpretasi, lalu Tindakan. UMKM tidak
          menerima tumpukan grafik, melainkan satu keputusan yang jelas untuk dijalankan.
        </p>
        <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap", marginTop: "var(--space-xl)" }}>
          <Badge>Temuan</Badge><Badge>Interpretasi</Badge><Badge>Tindakan</Badge><Badge variant="aktif">Keputusan</Badge>
        </div>
      </Feature>

      {/* BUKTI SURVEI */}
      <Feature band frame={<AppFrame title="hasil survei" sub="52 responden"><ResultMock /></AppFrame>}>
        <h2 className="section-head">Bukti awal dari 52 responden.</h2>
        <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
          Survei kebutuhan validasi rasa UMKM F&B dengan 10 pertanyaan. Angka di bawah
          adalah temuan yang melandasi VALIDASA.
        </p>
        <div style={{ display: "flex", gap: "var(--space-2xl)", marginTop: "var(--space-2xl)" }}>
          <div><div className="num-big">52</div><div className="label" style={{ marginTop: "var(--space-xs)" }}>responden survei</div></div>
          <div><div className="num-big">10</div><div className="label" style={{ marginTop: "var(--space-xs)" }}>pertanyaan</div></div>
        </div>
        <div style={{ marginTop: "var(--space-2xl)" }}>
          <Button href="/bukti-survei" variant="secondary">Lihat rincian Q1 sampai Q10</Button>
        </div>
      </Feature>

      {/* TARGET */}
      <Feature frame={<AppFrame title="segmen" sub="panel responden"><PanelMock /></AppFrame>}>
        <h2 className="section-head">Untuk siapa VALIDASA.</h2>
        <div style={{ marginTop: "var(--space-xl)" }}>
          <Poin items={[
            ["UMKM F&B yang meluncurkan varian rasa baru", "Uji dulu sebelum stok dibuat besar."],
            ["UMKM F&B yang stagnan", "Ingin mengubah pola keputusan, bukan sekadar menambah produk."],
            ["Calon wirausaha kuliner", "Ingin menguji ide sebelum produksi, termasuk cloud kitchen dan resep rumahan."],
          ]} />
        </div>
        <div style={{ marginTop: "var(--space-2xl)" }}>
          <Button href="/tentang" variant="secondary">Kenali VALIDASA</Button>
        </div>
      </Feature>

      {/* CTA */}
      <section className="section section--tight" id="daftar" style={{ background: "var(--color-accent-soft)" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <Reveal>
            <h2 className="section-head" style={{ maxWidth: "20ch" }}>Uji idemu sebelum produksi.</h2>
            <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
              VALIDASA terus membangun fondasi, menguji alur dan adopsi calon pengguna, lalu
              membuka kolaborasi untuk pengembangan berkelanjutan.
            </p>
            <div className="hero__actions" style={{ marginTop: "var(--space-xl)" }}>
              <Button href="/daftar" size="lg">Buat akun gratis</Button>
              <Button href="/tentang" variant="secondary" size="lg">Kenali VALIDASA</Button>
            </div>
            <p className="muted" style={{ marginTop: "var(--space-md)", fontSize: "var(--text-sm)" }}>
              Rasa yang dibaca, bukan ditebak.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
