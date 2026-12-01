"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card, CardContent, Button, Badge, Progress } from "@/components/ui";
import { Arrow, IconGauge, IconChat, IconTag, IconDrop } from "@/components/icons";
import { tanggal } from "@/lib/utils";
import type { Survey } from "@/lib/data";

const statusVar = { aktif: "aktif", draft: "draft", ditutup: "ditutup" } as const;

function Stat({ icon: Icon, label, value, sub }: { icon: typeof IconGauge; label: string; value: string | number; sub?: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-muted"><Icon size={18} /><span className="text-sm">{label}</span></div>
        <div className="mt-2 font-display text-3xl font-semibold text-ink">{value}</div>
        {sub ? <div className="mt-1 text-xs text-muted">{sub}</div> : null}
      </CardContent>
    </Card>
  );
}

function SurveiItem({ s }: { s: Survey }) {
  const persen = s.target ? Math.round((s.respons.length / s.target) * 100) : 0;
  return (
    <li className="border-b border-rule py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="title" style={{ fontSize: "1.0625rem" }}>{s.judul}</span>
            <Badge variant={statusVar[s.status]}>{s.status}</Badge>
          </div>
          <div className="mt-1 text-sm text-muted">
            {s.respons.length} respons dari target {s.target} · dibuat {tanggal(s.dibuat)}
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/isi-survei/${s.id}`}><Button variant="secondary" size="sm">Bagikan</Button></Link>
          <Link href={`/hasil-survei/${s.id}`}><Button size="sm">Lihat hasil</Button></Link>
        </div>
      </div>
      <Progress value={persen} tone={persen >= 100 ? "green" : "accent"} className="mt-3 h-2" />
    </li>
  );
}

function KartuKatalog({ s }: { s: Survey }) {
  return (
    <li className="border-b border-rule py-4 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="title" style={{ fontSize: "1.0625rem" }}>{s.judul}</div>
          <div className="mt-1 text-sm text-muted">{s.umkm} · {s.segmen}</div>
        </div>
        <Link href={`/isi-survei/${s.id}`}><Button variant="secondary" size="sm">Isi survei</Button></Link>
      </div>
    </li>
  );
}

export default function Dashboard() {
  const { user, surveys, surveiSaya, statistik } = useStore();
  const umkm = user?.peran === "umkm";

  // katalog: survei aktif milik orang lain (bukan milikmu sendiri)
  const bisaDiisi = surveys.filter((s) => s.status === "aktif" && s.ownerId !== user?.id);

  // statistik komunitas (untuk tampilan Penilai) — diberi label jelas, bukan milik pribadi
  const totalRespons = surveys.reduce((a, s) => a + s.respons.length, 0);
  const semuaSkor = surveys.flatMap((s) => s.respons.map((r) => r.skor));
  const rataKomunitas = semuaSkor.length ? semuaSkor.reduce((a, b) => a + b, 0) / semuaSkor.length : 0;
  const usahaCount = new Set(surveys.map((s) => s.umkm)).size;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Selamat datang, {user?.nama.split(" ")[0]}.
          </h1>
          <p className="mt-1 text-muted">
            {umkm
              ? "Semua yang kamu lihat di sini adalah survei dan data milikmu."
              : "Temukan survei yang sedang berjalan dan bantu pemilik usaha mengambil keputusan."}
          </p>
        </div>
        {umkm ? (
          <Link href="/buat-survei"><Button size="lg">Buat survei baru <Arrow /></Button></Link>
        ) : (
          <Link href="/jelajahi"><Button size="lg">Jelajahi survei <Arrow /></Button></Link>
        )}
      </div>

      {/* statistik — jujur sesuai peran */}
      {umkm ? (
        <div className="mt-8">
          <p className="label">Milikmu</p>
          <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat icon={IconDrop} label="Jumlah survei" value={statistik.jumlahSurvei} sub="yang kamu buat" />
            <Stat icon={IconChat} label="Respons masuk" value={statistik.jumlahRespons} sub="ke surveimu" />
            <Stat icon={IconGauge} label="Belum selesai" value={statistik.belumSelesai} sub="draft dan masih aktif" />
            <Stat icon={IconTag} label="Rata-rata skor rasa" value={statistik.rataSkor.toFixed(1)} sub="dari surveimu" />
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <p className="label">Di VALIDASA sekarang</p>
          <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat icon={IconDrop} label="Survei aktif" value={bisaDiisi.length} sub="tersedia untuk diisi" />
            <Stat icon={IconChat} label="Total respons" value={totalRespons} sub="dari komunitas" />
            <Stat icon={IconTag} label="Usaha terdaftar" value={usahaCount} sub="ikut divalidasi" />
            <Stat icon={IconGauge} label="Rata-rata skor" value={rataKomunitas.toFixed(1)} sub="skala 1 sampai 5" />
          </div>
        </div>
      )}

      {/* panel isi */}
      {umkm ? (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="title" style={{ fontSize: "1.35rem" }}>Survei terbarumu</h2>
              <Link href="/survei-saya" className="text-sm text-muted hover:text-ink">Lihat semua</Link>
            </div>
            {surveiSaya.length === 0 ? (
              <Card className="mt-4">
                <CardContent className="p-8 text-center">
                  <p className="title">Belum ada survei</p>
                  <p className="muted mx-auto mt-2 max-w-[38ch] text-sm">
                    Buat survei pertamamu untuk menguji rasa, harga, dan minat sebelum produksi.
                  </p>
                  <Link href="/buat-survei" className="mt-5 inline-block"><Button>Buat survei</Button></Link>
                </CardContent>
              </Card>
            ) : (
              <Card className="mt-4">
                <CardContent className="p-2">
                  <ul style={{ listStyle: "none", margin: 0, padding: "0 var(--space-md)" }}>
                    {surveiSaya.slice(0, 3).map((s) => <SurveiItem key={s.id} s={s} />)}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h2 className="title" style={{ fontSize: "1.35rem" }}>Survei yang bisa diisi</h2>
              <Link href="/jelajahi" className="text-sm text-muted hover:text-ink">Jelajahi</Link>
            </div>
            <Card className="mt-4">
              <CardContent className="p-2">
                <ul style={{ listStyle: "none", margin: 0, padding: "0 var(--space-md)" }}>
                  {bisaDiisi.slice(0, 3).map((s) => <KartuKatalog key={s.id} s={s} />)}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="title" style={{ fontSize: "1.35rem" }}>Survei yang bisa diisi</h2>
            <Link href="/jelajahi" className="text-sm text-muted hover:text-ink">Lihat semua</Link>
          </div>
          {bisaDiisi.length === 0 ? (
            <Card className="mt-4">
              <CardContent className="p-8 text-center">
                <p className="title">Belum ada survei aktif</p>
                <p className="muted mx-auto mt-2 max-w-[38ch] text-sm">Cek lagi nanti, biasanya survei baru muncul tiap hari.</p>
              </CardContent>
            </Card>
          ) : (
            <Card className="mt-4">
              <CardContent className="p-2">
                <ul style={{ listStyle: "none", margin: 0, padding: "0 var(--space-md)" }}>
                  {bisaDiisi.slice(0, 5).map((s) => <KartuKatalog key={s.id} s={s} />)}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}