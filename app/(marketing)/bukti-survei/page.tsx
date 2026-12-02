import { ScrollReveal as Reveal } from "@/components/gsap";
import { Arrow, IconGauge, IconTag, IconChat } from "@/components/icons";
import { Button, Badge, Card, CardContent, Progress, Separator } from "@/components/ui";
import { buktiSurvei, insightUtama } from "@/lib/data";
import Link from "next/link";

const demografi = [
  { label: "Karyawan", nilai: 28.8 },
  { label: "Mahasiswa", nilai: 26.9 },
  { label: "Pelajar", nilai: 25 },
  { label: "Wirausaha", nilai: 19.2 },
];

const gender = [
  { label: "Laki-laki", nilai: 59.6, jumlah: 31 },
  { label: "Perempuan", nilai: 40.4, jumlah: 21 },
];

const icons = [IconGauge, IconTag, IconChat];

export default function BuktiSurvei() {
  return (
    <>
      <section className="section section--tight" style={{ borderBottom: "1px solid var(--color-rule)" }}>
        <div className="container">
          <Reveal>
            <Badge variant="hangat">Bukti survei</Badge>
            <h1 className="display-s" style={{ marginTop: "var(--space-lg)", maxWidth: "20ch" }}>
              Yang kami dengar dari 52 responden.
            </h1>
            <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
              Survei kebutuhan validasi rasa UMKM F&B dengan 10 pertanyaan. Ini yang jadi
              dasar VALIDASA dirancang, bukan sekadar asumsi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* demografi */}
      <section className="section section--tight">
        <div className="container">
          <h2 className="section-head">Siapa yang menjawab.</h2>
          <div className="split" style={{ marginTop: "var(--space-2xl)" }}>
            <div>
              <p className="label" style={{ marginBottom: "var(--space-lg)" }}>Jenis kelamin</p>
              {gender.map((g) => (
                <div key={g.label} className="border-b border-rule py-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base text-ink">{g.label}</span>
                    <span className="figure text-ink">{g.nilai}% <span className="muted">({g.jumlah})</span></span>
                  </div>
                  <Progress value={g.nilai} className="mt-2" />
                </div>
              ))}
            </div>
            <div>
              <p className="label" style={{ marginBottom: "var(--space-lg)" }}>Kegiatan utama</p>
              {/* grafik dapat digeser mendatar di layar sempit */}
              <div className="overflow-x-auto pb-2">
                <div className="flex min-w-[420px] items-end gap-3" style={{ height: 180 }}>
                  {demografi.map((d) => (
                    <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                      <span className="figure text-ink">{d.nilai}%</span>
                      <div className="w-full rounded-t-[2px] bg-accent" style={{ height: `${d.nilai * 4}px` }} />
                      <span className="text-xs text-muted">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Q1 - Q10 */}
      <section className="section section--tight">
        <div className="container">
          <h2 className="section-head">Sepuluh pertanyaan, sepuluh temuan.</h2>
          <div style={{ marginTop: "var(--space-2xl)" }} className="ruled">
            {buktiSurvei.map((b) => (
              <div key={b.q} style={{ display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: "var(--space-xl)", alignItems: "start" }}>
                <span className="figure" style={{ color: "var(--color-accent)", fontSize: "1.125rem" }}>{b.q}</span>
                <div>
                  <h3 className="title" style={{ fontSize: "1.125rem" }}>{b.pertanyaan}</h3>
                  <p className="muted" style={{ marginTop: "var(--space-xs)", maxWidth: "42ch" }}>{b.temuan}</p>
                </div>
                <div>
                  {b.rincian.map((r) => (
                    <div key={r.label} className="mb-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm text-ink-2">{r.label}</span>
                        <span className="figure text-sm text-ink">{r.nilai}%</span>
                      </div>
                      <Progress value={r.nilai} tone={r.nilai === Math.max(...b.rincian.map((x) => x.nilai)) ? "accent" : "green"} className="mt-1 h-2.5" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* insight */}
      <section className="section" style={{ background: "var(--color-paper-2)", borderTop: "1px solid var(--color-rule)", borderBottom: "1px solid var(--color-rule)" }}>
        <div className="container">
          <h2 className="section-head">Tiga insight yang kami pegang.</h2>
          <div className="grid-3" style={{ marginTop: "var(--space-2xl)" }}>
            {insightUtama.map((s, i) => {
              const I = icons[i];
              return (
                <Reveal key={s.judul} delay={i * 0.08}>
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="figure text-4xl text-accent-ink">{s.angka}</div>
                      <h3 className="title mt-3">{s.judul}</h3>
                      <p className="muted mt-2 text-sm">{s.isi}</p>
                      <div className="mt-4 flex items-center gap-2 text-muted"><I size={20} /></div>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
          <Separator strong className="my-12" />
          <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
            <Link href="/daftar"><Button size="lg">Mulai validasi idemu <Arrow /></Button></Link>
            <Link href="/cara-kerja"><Button variant="secondary" size="lg">Pelajari cara kerja</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}