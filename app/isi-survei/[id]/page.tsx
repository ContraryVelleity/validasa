"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Logo } from "@/components/shells";
import { Card, CardContent, Button, Field, Input, Textarea, Alert, Separator, Badge } from "@/components/ui";
import { GsapFade as Fade } from "@/components/gsap";
import { Check } from "@/components/icons";
import { rupiah, cn } from "@/lib/utils";
import type { Response } from "@/lib/data";

const kesediaan: { v: Response["kesediaan"]; label: string }[] = [
  { v: "mau", label: "Pasti mencoba" },
  { v: "mungkin", label: "Mungkin mencoba" },
  { v: "tidak", label: "Tidak tertarik" },
];

export default function IsiSurvei() {
  const params = useParams<{ id: string }>();
  const { surveys, kirimRespons } = useStore();
  const survey = surveys.find((s) => s.id === params.id);

  const [nama, setNama] = useState("");
  const [skor, setSkor] = useState(4);
  const [harga, setHarga] = useState("");
  const [alasan, setAlasan] = useState("");
  const [kesediaanDipilih, setKesediaan] = useState<Response["kesediaan"]>("mau");
  const [terkirim, setTerkirim] = useState(false);

  if (!survey) {
    return (
      <div className="min-h-screen bg-paper">
        <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 py-6 lg:px-16">
          <Logo />
        </div>
        <main className="mx-auto max-w-[560px] px-5 py-16 text-center">
          <h1 className="title" style={{ fontSize: "1.5rem" }}>Survei tidak ditemukan</h1>
          <p className="muted mt-2">Tautan ini sudah tidak aktif atau surveinya sudah dihapus.</p>
          <Link href="/jelajahi" className="mt-6 inline-block"><Button variant="secondary">Jelajahi survei lain</Button></Link>
        </main>
      </div>
    );
  }

  const hargaAwal = harga || String(Math.round((survey.hargaMin + survey.hargaMax) / 2 / 500) * 500);

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    kirimRespons(survey.id, {
      nama: nama || "Anonim",
      skor,
      harga: Number(hargaAwal) || survey.hargaMin,
      alasan: alasan || "Tidak ada catatan tambahan.",
      kesediaan: kesediaanDipilih,
    });
    setTerkirim(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const respons = survey.respons;
  const rataSkor = respons.length ? respons.reduce((a, b) => a + b.skor, 0) / respons.length : 0;
  const mau = respons.filter((r) => r.kesediaan === "mau").length;

  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 py-6 lg:px-16">
        <Logo />
        <Badge variant="aktif">Survei aktif</Badge>
      </div>

      <main className="mx-auto max-w-[640px] px-5 pb-24">
        {terkirim ? (
          <Fade k="terima">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-soft text-green"><Check size={28} /></div>
                <h1 className="title mt-4" style={{ fontSize: "1.5rem" }}>Terima kasih, masukanmu tercatat</h1>
                <p className="muted mx-auto mt-2 max-w-[44ch]">
                  Jawabanmu langsung masuk ke hasil survei <span className="text-ink">{survey.judul}</span> dan ikut membentuk keputusan usaha ini.
                </p>
                <Separator className="my-6" />
                <div className="grid grid-cols-3 gap-3">
                  <div><div className="figure text-2xl text-ink">{respons.length}</div><div className="text-xs text-muted">total respons</div></div>
                  <div><div className="figure text-2xl text-ink">{rataSkor.toFixed(1)}</div><div className="text-xs text-muted">rata-rata skor</div></div>
                  <div><div className="figure text-2xl text-ink">{mau}</div><div className="text-xs text-muted">siap mencoba</div></div>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/jelajahi"><Button variant="secondary">Isi survei lain</Button></Link>
                </div>
              </CardContent>
            </Card>
          </Fade>
        ) : (
          <>
            <div>
              <p className="label">{survey.umkm} meminta masukanmu</p>
              <h1 className="display-s" style={{ marginTop: "var(--space-sm)", maxWidth: "20ch" }}>{survey.judul}</h1>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>{survey.hipotesis}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                <span>Segmen: <span className="text-ink">{survey.segmen}</span></span>
                <span>Rentang harga: <span className="figure text-ink">{rupiah(survey.hargaMin)} - {rupiah(survey.hargaMax)}</span></span>
              </div>
            </div>

            <Card className="mt-8">
              <CardContent className="p-6">
                <form onSubmit={kirim} className="grid gap-6">
                  <Field label="Nama (opsional)" htmlFor="nama">
                    <Input id="nama" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Agar usaha bisa berterima kasih" autoComplete="name" />
                  </Field>

                  <div>
                    <p className="text-sm font-medium text-ink">Seberapa menarik konsep rasa ini bagimu?</p>
                    <div className="mt-3 grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          type="button"
                          key={n}
                          onClick={() => setSkor(n)}
                          aria-pressed={skor === n}
                          aria-label={`Skor ${n}`}
                          className={cn(
                            "h-12 rounded-[8px] border font-display text-lg transition-colors focus-visible:outline-2 focus-visible:outline-focus",
                            skor === n ? "border-ink bg-accent text-accent-ink" : "border-rule bg-paper-2 text-ink hover:border-ink",
                          )}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-muted">1 kurang menarik, 5 sangat menarik.</p>
                  </div>

                  <Field label="Berapa harga yang menurutmu wajar?" htmlFor="harga" hint={`Pertimbangkan di sekitar ${rupiah(survey.hargaMin)} sampai ${rupiah(survey.hargaMax)}.`}>
                    <Input id="harga" inputMode="numeric" value={hargaAwal} onChange={(e) => setHarga(e.target.value)} />
                  </Field>

                  <Field label="Apa alasan utamamu memilih jawaban di atas?" htmlFor="alasan">
                    <Textarea id="alasan" value={alasan} onChange={(e) => setAlasan(e.target.value)} rows={3} placeholder="Ceritakan sedikit, misalnya soal konsep rasa, harga, atau kemasan…" />
                  </Field>

                  <div>
                    <p className="text-sm font-medium text-ink">Seberapa besar kemungkinanmu mencoba produk ini?</p>
                    <div className="mt-3 grid gap-2">
                      {kesediaan.map((k) => (
                        <button
                          type="button"
                          key={k.v}
                          onClick={() => setKesediaan(k.v)}
                          aria-pressed={kesediaanDipilih === k.v}
                          className={cn(
                            "flex items-center gap-3 rounded-card border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-focus",
                            kesediaanDipilih === k.v ? "border-ink bg-paper-3" : "border-rule bg-paper-2 hover:border-ink",
                          )}
                        >
                          <span className={cn("grid h-5 w-5 place-items-center rounded-full border-2", kesediaanDipilih === k.v ? "border-ink bg-accent" : "border-muted")} />
                          <span className="text-ink">{k.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full">Kirim jawaban</Button>
                  <p className="text-center text-xs text-muted">
                    Jawabanmu dirahasiakan. Yang dibagikan ke pemilik usaha hanya hasil agregatnya.
                  </p>
                </form>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}