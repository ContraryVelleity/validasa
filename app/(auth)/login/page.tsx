"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/shells";
import { Button, Input, PasswordInput, Field, Alert } from "@/components/ui";
import { useStore } from "@/lib/store";

export default function Login() {
  const router = useRouter();
  const { masuk } = useStore();
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [pesan, setPesan] = useState("");

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    const hasil = masuk(email, kataSandi);
    if (hasil.ok) router.push("/dashboard");
    else setPesan(hasil.pesan || "Email atau kata sandi belum cocok.");
  };

  return (
    <AuthShell
      title="Masuk ke VALIDASA"
      sub="Lanjutkan membuat survei atau membaca hasil validasi produkmu."
      footer={<>Belum punya akun? <Link href="/daftar" className="font-medium text-ink underline underline-offset-2">Daftar di sini</Link></>}
    >
      <form onSubmit={kirim} className="grid gap-5">
        {pesan ? (
          <Alert tone="peringatan" className="mb-1">{pesan}</Alert>
        ) : null}

        <Field label="Email" htmlFor="email">
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" autoComplete="email" required />
        </Field>

        <Field label="Kata sandi" htmlFor="sandi">
          <PasswordInput id="sandi" value={kataSandi} onChange={(e) => setKataSandi(e.target.value)} placeholder="Kata sandi kamu" autoComplete="current-password" required />
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-2">
            <input type="checkbox" className="h-4 w-4 rounded border-muted accent-[var(--color-accent)]" />
            Ingat saya
          </label>
          <a href="#" className="text-sm text-muted hover:text-ink">Lupa kata sandi?</a>
        </div>

        <Button type="submit" size="lg" className="w-full">Masuk</Button>
      </form>
    </AuthShell>
  );
}