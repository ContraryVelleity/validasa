"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Logo } from "@/components/shells";
import { Card, CardContent, Button, Badge, Progress, Separator } from "@/components/ui";
import { ScrollReveal as Reveal } from "@/components/gsap";
import { hitungFit } from "@/lib/data";
import { rupiah, tanggal, cn } from "@/lib/utils";

function Baris({ label, nilai, total, tone }: { label: string; nilai: number; total: number; tone?: "accent" | "green" }) {
  const persen = total ? Math.round((nilai / total) * 100) : 0;
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-ink-2">{label}</span>
        <span className="figure text-sm text-ink">{nilai} <span className="muted">({persen}%)</span></span>
      </div>
      <Progress value={persen} tone={tone} className="mt-1 h-2.5" />
    </div>
  );
}

export default function HasilSurvei() {
  const params = useParams<{ id: string }>();
  const { surveys } = useStore();
  const s = surveys.find((x) => x.id === params.id);

  if (!s) {
    return (
      <div className="min-h-screen bg-paper">
        <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 py-6 lg:px-16"><Logo /></div>
        <main className="mx-auto max-w-[560px] px-5 py-16 text-center">
          <h1 className="title" style={{ fontSize: "1.5rem" }}>Survei tidak ditemukan</h1>
          <Link href="/survei-saya" className="mt-6 inline-block"><Button variant="secondary">Ke Survei Saya</Button></Link>
        </main>
      </div>
    );
  }

  const r = s.respons;
  const n = r.length;
  const fit = hitungFit(s);
  const skorDist = [1, 2, 3, 4, 5].map((k) => ({ k, jml: r.filter((x) => x.skor === k).length }));
  const kesediaanDist = [
    { label: "Pasti mencoba", jml: r.filter((x) => x.kesediaan === "mau").length },
    { label: "Mungkin mencoba", jml: r.filter((x) => x.kesediaan === "mungkin").length },
    { label: "Tidak tertarik", jml: r.filter((x) => x.kesediaan === "tidak").length },
  ];
  const rataHarga = n ? r.reduce((a, b) => a + b.harga, 0) / n : 0;
  const minHarga = n ? Math.min(...r.map((x) => x.harga)) : 0;
  const maxHarga = n ? Math.max(...r.map((x) => x.harga)) : 0;

  const alasanHitung = new Map<string, number>();
  r.forEach((x) => alasanHitung.set(x.alasan, (alasanHitung.get(x.alasan) || 0) + 1));
  const alasanList = [...alasanHitung.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  const keputusanStyle: Record<string, string> = {
    lanjut: "stepkey--go",
    sesuaikan: "stepkey--adjust",
    batalkan: "stepkey--stop",
  };

  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto flex max-w-[1312px] items-center justify-between gap-4 px-5 py-6 lg:px-16">
        <Logo />
        <Link href="/survei-saya"><Button variant="secondary" size="sm">Ke Survei Saya</Button></Link>
      </div>

      <main className="mx-auto max-w-[1000px] px-5 pb-24">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={s.status === "aktif" ? "aktif" : s.status === "draft" ? "draft" : "ditutup"}>{s.status}</Badge>
            <span className="text-sm text-muted">{s.umkm} · dibuat {tanggal(s.dibuat)}</span>
          </div>
          <h1 className="display-s" style={{ marginTop: "var(--space-sm)" }}>{s.judul}</h1>
          <p className="lead" style={{ marginTop: "var(--space-lg)", maxWidth: "70ch" }}>{s.hipotesis}</p>
        </div>

        {/* ringkasan */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[["Total respons", n], ["Rata-rata skor", n ? (r.reduce((a, b) => a + b.skor, 0) / n).toFixed(1) : "-"], ["Harga wajar", n ? rupiah(Math.round(rataHarga / 500) * 500) : "-"], ["Siap mencoba", kesediaanDist[0].jml]].map(([k, v]) => (
            <Card key={k as string}>
              <CardContent className="p-5">
                <div className="text-sm text-muted">{k as string}</div>
                <div className="mt-1 font-display text-2xl font-semibold text-ink">{v as string}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {n === 0 ? (
          <Card className="mt-8">
            <CardContent className="p-10 text-center">
              <p className="title">Belum ada respons</p>
              <p className="muted mx-auto mt-2 max-w-[44ch] text-sm">Bagikan tautan survei ini ke target pasar. Grafik dan laporan FIT akan terbentuk sendiri saat respons mulai masuk.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* grafik */}
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Reveal>
                <Card>
                  <CardContent className="p-6">
                    <h2 className="title" style={{ fontSize: "1.25rem" }}>Sebaran skor rasa</h2>
                    <div className="mt-5 overflow-x-auto pb-2">
                      <div className="flex min-w-[320px] items-end gap-3" style={{ height: 180 }}>
                        {skorDist.map((d) => (
                          <div key={d.k} className="flex flex-1 flex-col items-center gap-2">
                            <span className="figure text-ink">{d.jml}</span>
                            <div className="w-full rounded-t-[2px] bg-accent" style={{ height: `${Math.max(4, (d.jml / n) * 140)}px` }} />
                            <span className="text-xs text-muted">{d.k}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-muted">Skor 1 sampai 5 untuk menariknya konsep rasa.</p>
                  </CardContent>
                </Card>
              </Reveal>

              <Reveal delay={0.08}>
                <Card>
                  <CardContent className="p-6">
                    <h2 className="title" style={{ fontSize: "1.25rem" }}>Kesediaan mencoba</h2>
                    <div className="mt-5">
                      {kesediaanDist.map((d) => <Baris key={d.label} label={d.label} nilai={d.jml} total={n} tone={d.label === "Pasti mencoba" ? "green" : "accent"} />)}
                    </div>
                    <Separator className="my-5" />
                    <h3 className="title" style={{ fontSize: "1.0625rem" }}>Rentang harga wajar</h3>
                    <div className="mt-3">
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="figure text-muted">{rupiah(minHarga)}</span>
                        <span className="figure text-muted">{rupiah(maxHarga)}</span>
                      </div>
                      <div className="relative mt-2 h-3 rounded-[2px] bg-paper-3">
                        <div className="absolute inset-y-0 rounded-[2px] bg-green"
                          style={{ left: `${((minHarga - s.hargaMin) / Math.max(1, s.hargaMax - s.hargaMin)) * 100}%`, right: `${100 - ((maxHarga - s.hargaMin) / Math.max(1, s.hargaMax - s.hargaMin)) * 100}%` }} />
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        Rata-rata <span className="figure text-ink">{rupiah(Math.round(rataHarga / 500) * 500)}</span> dari rentang yang diuji {rupiah(s.hargaMin)} sampai {rupiah(s.hargaMax)}.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            </div>

            {/* alasan */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <h2 className="title" style={{ fontSize: "1.25rem" }}>Cuplikan alasan responden</h2>
                <ul className="mt-4 space-y-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {alasanList.map(([alasan]) => (
                    <li key={alasan}>
                      <span className="text-ink">"{alasan}"</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Laporan FIT */}
            <div style={{ background: "var(--color-ink)", color: "var(--color-paper)" }} className="mt-10 rounded-card p-8">
              <h2 className="section-head" style={{ color: "var(--color-paper)", maxWidth: "24ch" }}>Laporan FIT</h2>
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {[["Temuan", fit.temuan], ["Interpretasi", fit.interpretasi], ["Tindakan", fit.tindakan]].map(([k, v], i) => (
                  <div key={k} style={{ borderTop: "2px solid var(--color-accent)", paddingTop: "var(--space-lg)" }}>
                    <div className="figure" style={{ color: "var(--color-accent-soft)" }}>{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="title" style={{ color: "var(--color-paper)", marginTop: "var(--space-xs)" }}>{k}</h3>
                    <p style={{ color: "color-mix(in oklab, var(--color-paper) 76%, transparent)", marginTop: "var(--space-xs)", fontSize: "var(--text-sm)" }}>{v}</p>
                  </div>
                ))}
              </div>

              {/* gerbang keputusan */}
              <div className="notebook mt-8" style={{ background: "var(--color-paper-2)", color: "var(--color-ink)" }}>
                <div className="notebook__head">
                  <span className="notebook__kind"><span className="notebook__dot" /> Gerbang keputusan</span>
                  <span className="notebook__time">hasil akhir</span>
                </div>
                <div className="notebook__foot">
                  <div className={cn("stepkey", fit.keputusan === "lanjut" ? keputusanStyle.lanjut : "stepkey--stop")}>Lanjut ke produksi terbatas</div>
                  <div className={cn("stepkey", fit.keputusan === "sesuaikan" ? keputusanStyle.sesuaikan : "stepkey--stop")}>Sesuaikan satu variabel</div>
                  <div className={cn("stepkey", fit.keputusan === "batalkan" ? keputusanStyle.batalkan : "stepkey--stop")}>Batalkan dan ganti konsep</div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}