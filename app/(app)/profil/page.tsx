"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Card, CardContent, Button, Input, PasswordInput, Field, Label, Alert, Separator, Badge } from "@/components/ui";
import { aktivitas, type Role } from "@/lib/data";
import { tanggal } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function Profil() {
  const router = useRouter();
  const { user, ubahProfil, ubahPeran, keluar } = useStore();
  const [nama, setNama] = useState(user?.nama || "");
  const [usaha, setUsaha] = useState(user?.usaha || "");
  const [sandi, setSandi] = useState("");
  const [simpan, setSimpan] = useState(false);

  if (!user) return null;

  const simpanProfil = (e: React.FormEvent) => {
    e.preventDefault();
    ubahProfil({ nama, usaha: usaha || undefined, ...(sandi ? { kataSandi: sandi } : {}) });
    setSandi("");
    setSimpan(true);
    setTimeout(() => setSimpan(false), 2000);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">Profil dan pengaturan</h1>
      <p className="mt-1 text-muted">Atur identitas, peran, dan kata sandi. Riwayat aktivitas ada di bawah.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* kartu identitas */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-accent font-display text-xl font-semibold text-accent-ink">
                {user.nama.charAt(0)}
              </span>
              <div>
                <div className="title">{user.nama}</div>
                <div className="text-sm text-muted">{user.email}</div>
              </div>
            </div>
            <Separator className="my-5" />
            <div className="grid gap-3 text-sm">
              <div className="flex justify-between"><span className="muted">Peran</span><Badge variant="hangat">{user.peran === "umkm" ? "UMKM" : "Penilai"}</Badge></div>
              <div className="flex justify-between"><span className="muted">Usaha</span><span className="text-ink">{user.usaha || "-"}</span></div>
              <div className="flex justify-between"><span className="muted">Bergabung</span><span className="text-ink">{tanggal(user.bergabung)}</span></div>
            </div>
            <Separator className="my-5" />
            <Button variant="danger" className="w-full" onClick={() => { keluar(); router.push("/login"); }}>Keluar dari akun</Button>
          </CardContent>
        </Card>

        {/* pengaturan */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h2 className="title" style={{ fontSize: "1.25rem" }}>Ubah data akun</h2>
            <form onSubmit={simpanProfil} className="mt-5 grid gap-5">
              {simpan ? <Alert tone="sukses">Perubahan sudah disimpan.</Alert> : null}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nama" htmlFor="nama">
                  <Input id="nama" value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" />
                </Field>
                <Field label="Nama usaha" htmlFor="usaha">
                  <Input id="usaha" value={usaha} onChange={(e) => setUsaha(e.target.value)} autoComplete="organization" />
                </Field>
              </div>
              <Field label="Kata sandi baru" htmlFor="sandi" hint="Kosongkan bila tidak ingin mengganti.">
                <PasswordInput id="sandi" value={sandi} onChange={(e) => setSandi(e.target.value)} autoComplete="new-password" placeholder="Minimal 8 karakter" />
              </Field>

              <div>
                <Label>Peran aktif</Label>
                <p className="mt-1 text-xs text-muted">Satu akun bisa membuat survei sekaligus mengisi survei. Ganti peran kapan saja.</p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {(["umkm", "penilai"] as Role[]).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => ubahPeran(p)}
                      aria-pressed={user.peran === p}
                      className={cn(
                        "rounded-card border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-focus",
                        user.peran === p ? "border-ink bg-paper-3" : "border-rule bg-paper-2 hover:border-ink",
                      )}
                    >
                      <span className="block font-display text-base font-semibold text-ink">{p === "umkm" ? "UMKM" : "Penilai"}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {p === "umkm" ? "Membuat dan mengelola survei produk." : "Mengisi survei dan memberi masukan."}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Button type="submit">Simpan perubahan</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* riwayat aktivitas */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <h2 className="title" style={{ fontSize: "1.25rem" }}>Riwayat aktivitas</h2>
          <ul className="ruled mt-4" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {aktivitas.map((a) => (
              <li key={a.waktu} className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-ink">{a.teks}</span>
                <span className="figure text-sm text-muted">{a.waktu}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}