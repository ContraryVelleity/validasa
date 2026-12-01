"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu, X, Home, Compass, PlusSquare, User, LayoutDashboard,
  FilePlus2, ListChecks, LogOut, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui";

export function Logo({ size = 34, wordmark = true }: { size?: number; wordmark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="VALIDASA beranda">
      <Image src="/logo-mark.png" alt="" width={size * 1.4} height={size} style={{ height: size, width: "auto" }} />
      {wordmark ? (
        <span className="flex flex-col leading-none">
          <strong className="font-display text-lg font-semibold tracking-tight text-ink">VALIDASA</strong>
          <span className="text-[0.7rem] text-muted">Laboratorium validasi citarasa</span>
        </span>
      ) : null}
    </Link>
  );
}

const publikLinks = [
  { href: "/", label: "Beranda" },
  { href: "/cara-kerja", label: "Cara Kerja" },
  { href: "/bukti-survei", label: "Bukti Survei" },
  { href: "/tentang", label: "Tentang" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);
  const { user } = useStore();
  return (
    <header className="nav sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {publikLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Link href="/dashboard"><Button variant="secondary" size="sm">Dashboard</Button></Link>
          ) : (
            <>
              <Link href="/login"><Button variant="ghost" size="sm">Masuk</Button></Link>
              <Link href="/daftar"><Button size="sm">Daftar</Button></Link>
            </>
          )}
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-[8px] border border-rule text-ink lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-rule bg-paper px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {publikLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-[8px] px-3 py-2.5 text-base text-ink hover:bg-paper-3">
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-3">
              <Link href="/login" className="flex-1" onClick={() => setOpen(false)}>
                <Button variant="secondary" className="w-full">Masuk</Button>
              </Link>
              <Link href="/daftar" className="flex-1" onClick={() => setOpen(false)}>
                <Button className="w-full">Daftar</Button>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="closing border-t border-ink bg-paper-3">
      <div className="wrap py-14">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[32ch]">
            <Logo size={30} />
            <p className="mt-4 text-sm text-muted">
              Laboratorium validasi citarasa untuk UMKM F&B. Survei menjadi keputusan.
            </p>
          </div>
          <div>
            <p className="mb-4 text-sm font-medium text-ink">Halaman</p>
            <ul className="grid gap-2">
              {publikLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm text-muted hover:text-ink">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-medium text-ink">Akun</p>
            <ul className="grid gap-2">
              <li><Link href="/daftar" className="text-sm text-muted hover:text-ink">Daftar</Link></li>
              <li><Link href="/login" className="text-sm text-muted hover:text-ink">Masuk</Link></li>
              <li><Link href="/jelajahi" className="text-sm text-muted hover:text-ink">Jelajahi survei</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-medium text-ink">Hubungi kami</p>
            <ul className="grid gap-2 text-sm text-muted">
              <li><a href="https://instagram.com/validasa.id" target="_blank" rel="noopener" className="hover:text-ink">Instagram @validasa.id</a></li>
              <li><a href="mailto:halo@validasa.id" className="hover:text-ink">halo@validasa.id</a></li>
              <li><a href="tel:+622150892145" className="hover:text-ink">+62-21-5089-2145</a></li>
              <li><a href="https://wa.me/6285123607432" target="_blank" rel="noopener" className="hover:text-ink">WhatsApp +62-851-2360-7432</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3">
          <span className="text-xs text-muted">© 2026 VALIDASA. Rasa yang dibaca, bukan ditebak.</span>
          <span className="text-xs text-muted">Komponen UI diadaptasi dari Uiverse (MIT).</span>
        </div>
      </div>
    </footer>
  );
}

/* ── App shell (top bar desktop + bottom nav mobile) ── */
const appLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/buat-survei", label: "Buat Survei", icon: FilePlus2 },
  { href: "/survei-saya", label: "Survei Saya", icon: ListChecks },
  { href: "/jelajahi", label: "Jelajahi", icon: Compass },
];

const bottomLinks = [
  { href: "/dashboard", label: "Beranda", icon: Home },
  { href: "/jelajahi", label: "Jelajahi", icon: Compass },
  { href: "/buat-survei", label: "Buat", icon: PlusSquare },
  { href: "/profil", label: "Profil", icon: User },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { user, hydrated, keluar } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (hydrated && !user) router.replace("/login");
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return <div className="grid min-h-screen place-items-center text-muted">{hydrated ? "Mengalihkan ke halaman masuk…" : "Memuat…"}</div>;
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur">
        <div className="container flex h-[72px] items-center justify-between gap-6">
          <Logo size={30} wordmark={false} />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi aplikasi">
            {appLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link key={l.href} href={l.href}
                  className={cn("rounded-pill px-4 py-2 text-sm font-medium transition-colors",
                    active ? "bg-paper-3 text-ink" : "text-ink-2 hover:text-ink")}>
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/profil" className="hidden items-center gap-2 rounded-pill border border-rule px-3 py-1.5 sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-ink">
                {user.nama.charAt(0)}
              </span>
              <span className="text-sm text-ink">{user.nama}</span>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => { keluar(); router.push("/login"); }} aria-label="Keluar">
              <LogOut size={16} />
            </Button>
          </div>
        </div>
      </header>

      <main className="container pb-28 pt-8 lg:pb-16">{children}</main>

      {/* Bottom navigation mobile: empat tombol besar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-paper-2/95 backdrop-blur lg:hidden"
        aria-label="Navigasi bawah"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {bottomLinks.map((l) => {
            const active = pathname === l.href;
            const Icon = l.icon;
            return (
              <Link key={l.href} href={l.href}
                className={cn("flex min-h-[64px] flex-col items-center justify-center gap-1 touch-manipulation",
                  active ? "text-accent-ink" : "text-muted")}>
                <span className={cn("grid h-9 w-9 place-items-center rounded-full", active ? "bg-accent" : "transparent")}>
                  <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
                </span>
                <span className="text-xs font-medium">{l.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

/* ── Auth shell (terpusat) ─────────────────────────── */
export function AuthShell({ title, sub, children, footer }: { title: string; sub: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 py-6 lg:px-16">
        <Logo />
        <Link href="/" className="text-sm text-muted hover:text-ink">Kembali ke beranda</Link>
      </div>
      <main className="mx-auto flex max-w-[480px] flex-col px-5 pb-20">
        <div className="rounded-card border border-rule bg-paper-2 p-8 shadow-[0_1px_2px_oklch(18%_0.006_60/0.08),0_14px_28px_-16px_oklch(18%_0.006_60/0.28)]">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
          <p className="mt-2 text-sm text-muted">{sub}</p>
          <div className="mt-7">{children}</div>
        </div>
        {footer ? <div className="mt-6 text-center text-sm text-muted">{footer}</div> : null}
      </main>
    </div>
  );
}

export { Settings };
