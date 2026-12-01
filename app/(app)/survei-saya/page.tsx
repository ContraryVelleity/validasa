"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card, CardContent, Button, Badge, Progress, Alert } from "@/components/ui";
import { Arrow } from "@/components/icons";
import { tanggal, rupiah } from "@/lib/utils";

const statusVar = { aktif: "aktif", draft: "draft", ditutup: "ditutup" } as const;

export default function SurveiSaya() {
  const { surveiSaya, ubahStatus, user } = useStore();
  const [salin, setSalin] = useState("");

  const bagikan = async (id: string) => {
    const link = `${window.location.origin}/isi-survei/${id}`;
    try {
      await navigator.clipboard.writeText(link);
      setSalin(id);
      setTimeout(() => setSalin(""), 1800);
    } catch {
      setSalin(id);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Survei saya</h1>
          <p className="mt-1 text-muted">Kelola survei milik {user?.usaha || user?.nama}, bagikan tautannya, lalu baca hasilnya.</p>
        </div>
        <Link href="/buat-survei"><Button size="lg">Buat survei baru <Arrow /></Button></Link>
      </div>

      {surveiSaya.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="p-10 text-center">
            <p className="title">Belum ada survei</p>
            <p className="muted mx-auto mt-2 max-w-[42ch] text-sm">
              Survei yang kamu buat akan muncul di sini. Mulai dari hipotesis rasa untuk produk pertamamu.
            </p>
            <Link href="/buat-survei" className="mt-5 inline-block"><Button>Buat survei</Button></Link>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4">
          {surveiSaya.map((s) => {
            const persen = s.target ? Math.round((s.respons.length / s.target) * 100) : 0;
            return (
              <Card key={s.id}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="title" style={{ fontSize: "1.25rem" }}>{s.judul}</h2>
                        <Badge variant={statusVar[s.status]}>{s.status}</Badge>
                      </div>
                      <p className="muted mt-1 max-w-[60ch] text-sm">{s.hipotesis}</p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                        <span>Segmen: <span className="text-ink">{s.segmen}</span></span>
                        <span>Harga diuji: <span className="figure text-ink">{rupiah(s.hargaMin)} - {rupiah(s.hargaMax)}</span></span>
                        <span>Dibuat {tanggal(s.dibuat)}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="secondary" size="sm" onClick={() => bagikan(s.id)}>
                        {salin === s.id ? "Tautan disalin" : "Bagikan tautan"}
                      </Button>
                      <Link href={`/isi-survei/${s.id}`}><Button variant="ghost" size="sm">Pratinjau</Button></Link>
                      <Link href={`/hasil-survei/${s.id}`}><Button size="sm">Lihat hasil</Button></Link>
                      {s.status === "draft" ? (
                        <Button variant="outline" size="sm" onClick={() => ubahStatus(s.id, "aktif")}>Terbitkan</Button>
                      ) : s.status === "aktif" ? (
                        <Button variant="danger" size="sm" onClick={() => ubahStatus(s.id, "ditutup")}>Tutup</Button>
                      ) : null}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="muted">{s.respons.length} respons masuk dari target {s.target}</span>
                      <span className="figure text-ink">{persen}%</span>
                    </div>
                    <Progress value={persen} tone={persen >= 100 ? "green" : "accent"} className="mt-2 h-2.5" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {salin ? <div className="fixed inset-x-4 bottom-24 z-40 lg:bottom-8"><Alert tone="sukses">Tautan survei sudah disalin ke papan klip.</Alert></div> : null}
    </div>
  );
}