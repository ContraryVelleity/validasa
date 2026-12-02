"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, templatePertanyaan } from "@/lib/store";
import { Card, CardContent, Button, Input, Field, Textarea, Select, Badge, Alert, Separator } from "@/components/ui";
import { GsapFade as Fade } from "@/components/gsap";
import { Arrow, Check } from "@/components/icons";
import { rupiah, cn } from "@/lib/utils";
import type { Question, QuestionType } from "@/lib/data";

const langkahLabel = ["Hipotesis rasa", "Pertanyaan", "Terbitkan"];
const jenisLabel: Record<QuestionType, string> = {
  rating: "Skor 1 sampai 5",
  choice: "Pilihan",
  price: "Harga",
  text: "Jawaban bebas",
};

export default function BuatSurvei() {
  const { buatSurvei, ubahStatus, sisaTrial } = useStore();
  const [step, setStep] = useState(0);
  const [judul, setJudul] = useState("");
  const [hipotesis, setHipotesis] = useState("");
  const [segmen, setSegmen] = useState("");
  const [hargaMin, setHargaMin] = useState("15000");
  const [hargaMax, setHargaMax] = useState("25000");
  const [pertanyaan, setPertanyaan] = useState<Question[]>(templatePertanyaan.map((q) => ({ ...q })));
  const [tautan, setTautan] = useState("");
  const [bayar, setBayar] = useState(false);
  const [memproses, setMemproses] = useState(false);

  const ubahPertanyaan = (id: string, patch: Partial<Question>) =>
    setPertanyaan((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  const hapusPertanyaan = (id: string) =>
    setPertanyaan((prev) => prev.filter((q) => q.id !== id));
  const tambahPertanyaan = () =>
    setPertanyaan((prev) => [
      ...prev,
      { id: "q" + Date.now(), type: "text", label: "", required: false },
    ]);

  const terbitkan = () => {
    const id = buatSurvei({
      judul: judul || "Survei baru",
      hipotesis,
      segmen,
      hargaMin: Number(hargaMin) || 0,
      hargaMax: Number(hargaMax) || 0,
      pertanyaan: pertanyaan.filter((q) => q.label.trim()),
    });
    ubahStatus(id, "aktif");
    setTautan(`${window.location.origin}/isi-survei/${id}`);
    setStep(3);
  };

  const bayarDanTerbitkan = () => {
    setMemproses(true);
    setTimeout(() => {
      setMemproses(false);
      setBayar(false);
      terbitkan();
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Buat survei</h1>
      <p className="mt-1 text-muted">Tiga langkah singkat. Dari hipotesis rasa sampai tautan yang siap dibagikan.</p>

      {/* status trial / harga */}
      <div className="mt-3 inline-flex items-center gap-2 rounded-pill border border-rule bg-paper-2 px-3 py-1 text-xs">
        {sisaTrial > 0 ? (
          <>
            <Badge variant="aktif">Trial</Badge>
            <span className="text-muted">{sisaTrial} dari 3 survei pertama gratis tersisa</span>
          </>
        ) : (
          <>
            <span className="text-muted">Survei berikutnya</span>
            <span className="figure text-ink">{rupiah(30000)}</span>
            <span className="text-muted">/ survei</span>
          </>
        )}
      </div>

      {/* indikator langkah */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          {langkahLabel.map((l, i) => (
            <div key={l} className="flex flex-1 flex-col gap-2">
              <div className={cn("h-1.5 rounded-full", i <= step ? "bg-accent" : "bg-paper-3")} />
              <span className={cn("text-xs", i <= step ? "text-ink" : "text-muted")}>
                {i + 1}. {l}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Card className="mt-6">
        <CardContent className="p-6">
          {step === 0 ? (
            <Fade k={0}>
              <h2 className="title" style={{ fontSize: "1.35rem" }}>Tentukan hipotesis rasa</h2>
              <p className="muted mt-1 text-sm">Rumuskan dengan jelas rasa yang ditawarkan, segmen yang dituju, dan harga yang mau diuji.</p>
              <div className="mt-6 grid gap-5">
                <Field label="Nama produk" htmlFor="judul">
                  <Input id="judul" value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Contoh: Es kopi aren susu" />
                </Field>
                <Field label="Hipotesis rasa" htmlFor="hipotesis" hint="Satu atau dua kalimat yang bisa dibuktikan atau dibantah oleh respons.">
                  <Textarea id="hipotesis" value={hipotesis} onChange={(e) => setHipotesis(e.target.value)} rows={3} placeholder="Contoh: Pekerja kantor usia 22 sampai 35 tahun mencari es kopi manisnya pas di bawah Rp20.000." />
                </Field>
                <Field label="Segmen target" htmlFor="segmen">
                  <Input id="segmen" value={segmen} onChange={(e) => setSegmen(e.target.value)} placeholder="Contoh: Pekerja kantor" />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Harga terendah yang diuji" htmlFor="min">
                    <Input id="min" inputMode="numeric" value={hargaMin} onChange={(e) => setHargaMin(e.target.value)} />
                  </Field>
                  <Field label="Harga tertinggi yang diuji" htmlFor="max">
                    <Input id="max" inputMode="numeric" value={hargaMax} onChange={(e) => setHargaMax(e.target.value)} />
                  </Field>
                </div>
              </div>
            </Fade>
          ) : step === 1 ? (
            <Fade k={1}>
              <h2 className="title" style={{ fontSize: "1.35rem" }}>Susun pertanyaan</h2>
              <p className="muted mt-1 text-sm">Pertanyaan bawaan sudah tersusun. Ubah seperlunya supaya pas dengan produkmu.</p>
              <div className="mt-6 grid gap-4">
                {pertanyaan.map((q, i) => (
                  <div key={q.id} className="rounded-card border border-rule bg-paper-3 p-4">
                    <div className="flex items-start gap-3">
                      <span className="figure mt-2 text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <div className="flex-1">
                        <Textarea
                          value={q.label}
                          onChange={(e) => ubahPertanyaan(q.id, { label: e.target.value })}
                          rows={2}
                          placeholder="Tulis pertanyaan…"
                          className="bg-paper-2"
                        />
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <Select
                            value={q.type}
                            onChange={(e) => ubahPertanyaan(q.id, { type: e.target.value as QuestionType })}
                            className="h-9 w-auto text-sm"
                            aria-label="Jenis pertanyaan"
                          >
                            {(Object.keys(jenisLabel) as QuestionType[]).map((t) => (
                              <option key={t} value={t}>{jenisLabel[t]}</option>
                            ))}
                          </Select>
                          <Badge>{jenisLabel[q.type]}</Badge>
                          {pertanyaan.length > 1 ? (
                            <button type="button" onClick={() => hapusPertanyaan(q.id)} className="ml-auto text-sm text-muted hover:text-ink">
                              Hapus
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="secondary" onClick={tambahPertanyaan}>+ Tambah pertanyaan</Button>
              </div>
            </Fade>
          ) : step === 2 ? (
            <Fade k={2}>
              <h2 className="title" style={{ fontSize: "1.35rem" }}>Cek ulang, lalu terbitkan</h2>
              <p className="muted mt-1 text-sm">Pastikan semuanya sudah pas. Setelah terbit, tautan survei siap dibagikan ke target pasar.</p>
              <div className="mt-6 grid gap-4">
                {[["Nama produk", judul || "-"],
                  ["Hipotesis", hipotesis || "-"],
                  ["Segmen target", segmen || "-"],
                  ["Rentang harga diuji", `${rupiah(Number(hargaMin) || 0)} - ${rupiah(Number(hargaMax) || 0)}`],
                  ["Jumlah pertanyaan", `${pertanyaan.filter((q) => q.label.trim()).length} pertanyaan`]].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-rule pb-3">
                    <span className="text-sm text-muted">{k}</span>
                    <span className="max-w-[60%] text-right text-ink">{v}</span>
                  </div>
                ))}
              </div>
            </Fade>
          ) : (
            <Fade k={3}>
              <div className="text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-soft text-green"><Check size={28} /></div>
                <h2 className="title mt-4" style={{ fontSize: "1.5rem" }}>Survei sudah terbit</h2>
                <p className="muted mx-auto mt-2 max-w-[46ch] text-sm">Bagikan tautan ini ke target pasar. Respons yang masuk langsung terbaca di halaman hasil.</p>
                <div className="mt-5 rounded-card border border-rule bg-paper-3 p-4">
                  <div className="figure break-all text-ink">{tautan}</div>
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button size="lg" onClick={() => navigator.clipboard?.writeText(tautan)}>Salin tautan</Button>
                  <Link href="/survei-saya"><Button variant="secondary" size="lg">Ke Survei Saya</Button></Link>
                </div>
              </div>
            </Fade>
          )}

          {step < 3 ? (
            <>
              <Separator className="my-6" />
              <div className="flex items-center justify-between gap-3">
                <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                  Kembali
                </Button>
                {step < 2 ? (
                  <Button size="lg" onClick={() => setStep((s) => s + 1)}>Lanjut <Arrow /></Button>
                ) : (
                  <Button size="lg" onClick={() => (sisaTrial > 0 ? terbitkan() : setBayar(true))}>Terbitkan survei <Arrow /></Button>
                )}
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>

      {step === 1 ? <Alert className="mt-4">Tips: hindari pertanyaan yang menggiring, seperti "enak, kan?". Tanyakan rasa yang dicari, ekspektasi, harga wajar, dan alasannya.</Alert> : null}

      {/* Modal pembayaran survei (tersimulasi) */}
      {bayar ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-label="Bayar survei">
          <Card className="w-full max-w-[420px]">
            <CardContent className="p-6">
              <h2 className="title" style={{ fontSize: "1.3rem" }}>Terbitkan survei</h2>
              <p className="muted mt-1 text-sm">3 survei pertama gratis sudah habis. Untuk survei berikutnya, biayanya {rupiah(30000)} per survei.</p>

              <div className="mt-4 rounded-[12px] border border-rule bg-paper-2 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted">Biaya terbitkan 1 survei</span>
                  <span className="figure text-2xl text-ink">{rupiah(30000)}</span>
                </div>
                <div className="mt-2 text-xs text-muted">Pembayaran aman via QRIS / transfer bank.</div>
              </div>

              <Button size="lg" className="mt-4 w-full" onClick={bayarDanTerbitkan} disabled={memproses}>
                {memproses ? "Memproses pembayaran…" : `Bayar ${rupiah(30000)} & Terbitkan`}
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setBayar(false)} disabled={memproses}>Batal</Button>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}