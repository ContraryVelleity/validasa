"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/shells";
import { Button, Input, PasswordInput, Field, Alert, Label } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/data";
import { cn } from "@/lib/utils";

const peran: { v: Role; label: string; isi: string }[] = [
  { v: "umkm", label: "UMKM", isi: "Saya ingin membuat survei untuk menguji ide produk." },
  { v: "penilai", label: "Penilai", isi: "Saya ingin mengisi survei dan memberi masukan jujur." },
];

export default function Daftar() {
  const router = useRouter();
  const { daftar } = useStore();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [usaha, setUsaha] = useState("");
  const [peranDipilih, setPeranDipilih] = useState<Role>("umkm");
  const [pesan, setPesan] = useState("");

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    const hasil = daftar({ nama, email, kataSandi, peran: peranDipilih, usaha: usaha || undefined });
    if (hasil.ok) router.push("/dashboard");
    else setPesan(hasil.pesan || "Pendaftaran belum berhasil.");
  };

  return (
    <AuthShell
      title="Buat akun VALIDASA"
      sub="Satu akun bisa dipakai untuk membuat survei sekaligus mengisi survei. Perannya bisa diubah kapan saja."
      footer={<>Sudah punya akun? <Link href="/login" className="font-medium text-ink underline underline-offset-2">Masuk di sini</Link></>}
    >
      <form onSubmit={kirim} className="grid gap-5">
        {pesan ? <Alert tone="peringatan">{pesan}</Alert> : null}

        <Field label="Nama lengkap" htmlFor="nama">
          <Input id="nama" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama kamu" autoComplete="name" required />
        </Field>

        <Field label="Email" htmlFor="email">
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" autoComplete="email" required />
        </Field>

        <Field label="Kata sandi" htmlFor="sandi" hint="Gunakan kombinasi huruf dan angka, minimal 8 karakter.">
          <PasswordInput id="sandi" value={kataSandi} onChange={(e) => setKataSandi(e.target.value)} placeholder="Minimal 8 karakter" autoComplete="new-password" minLength={8} required />
        </Field>

        <Field label="Nama usaha (opsional)" htmlFor="usaha">
          <Input id="usaha" value={usaha} onChange={(e) => setUsaha(e.target.value)} placeholder="Contoh: Kopi Senja" autoComplete="organization" />
        </Field>

        <div>
          <Label>Pilih peran</Label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {peran.map((p) => (
              <button
                type="button"
                key={p.v}
                onClick={() => setPeranDipilih(p.v)}
                aria-pressed={peranDipilih === p.v}
                className={cn(
                  "rounded-card border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-focus",
                  peranDipilih === p.v ? "border-ink bg-paper-3" : "border-rule bg-paper-2 hover:border-ink",
                )}
              >
                <span className="block font-display text-base font-semibold text-ink">{p.label}</span>
                <span className="mt-1 block text-xs text-muted">{p.isi}</span>
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full">Daftar sekarang</Button>
        <p className="text-center text-xs text-muted">Dengan mendaftar, kamu setuju untuk memakai VALIDASA secara wajar.</p>
      </form>
    </AuthShell>
  );
}