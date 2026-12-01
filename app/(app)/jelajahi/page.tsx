"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Card, CardContent, Button, Badge, Input } from "@/components/ui";
import { Search } from "lucide-react";
import { rupiah } from "@/lib/utils";

export default function Jelajahi() {
  const { surveys } = useStore();
  const [q, setQ] = useState("");

  const aktif = surveys.filter((s) => s.status === "aktif");
  const hasil = aktif.filter(
    (s) =>
      s.judul.toLowerCase().includes(q.toLowerCase()) ||
      s.umkm.toLowerCase().includes(q.toLowerCase()) ||
      s.segmen.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Jelajahi survei</h1>
      <p className="mt-1 max-w-[60ch] text-muted">
        Pilih survei yang sedang berjalan, beri masukan jujur, lalu lihat bagaimana jawabanmu membentuk keputusan sebuah usaha.
      </p>

      <div className="relative mt-6 max-w-md">
        <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari produk, usaha, atau segmen…"
          aria-label="Cari survei"
          className="pl-10"
        />
      </div>

      {hasil.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="p-10 text-center">
            <p className="title">Tidak ada survei yang cocok</p>
            <p className="muted mx-auto mt-2 max-w-[42ch] text-sm">Coba kata kunci lain, atau lihat semua survei yang sedang aktif.</p>
            <Button variant="secondary" className="mt-5" onClick={() => setQ("")}>Tampilkan semua</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {hasil.map((s) => (
            <Card key={s.id}>
              <CardContent className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="title" style={{ fontSize: "1.25rem" }}>{s.judul}</h2>
                    <p className="mt-1 text-sm text-muted">{s.umkm}</p>
                  </div>
                  <Badge variant="aktif">aktif</Badge>
                </div>
                <p className="muted mt-3 text-sm">{s.hipotesis}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <span className="text-muted">Segmen: <span className="text-ink">{s.segmen}</span></span>
                  <span className="text-muted">Harga: <span className="figure text-ink">{rupiah(s.hargaMin)} - {rupiah(s.hargaMax)}</span></span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="text-sm text-muted">{s.respons.length} orang sudah menjawab</span>
                  <Link href={`/isi-survei/${s.id}`}><Button size="sm">Isi survei</Button></Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}