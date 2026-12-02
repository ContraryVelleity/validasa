"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  surveys as seedSurveys,
  users as seedUsers,
  templatePertanyaan,
  type Role,
  type Survey,
  type SurveyStatus,
  type User,
  type Response,
  type Question,
} from "./data";

type NewSurvey = {
  judul: string;
  hipotesis: string;
  segmen: string;
  hargaMin: number;
  hargaMax: number;
  pertanyaan: Question[];
};

type Store = {
  user: User | null;
  hydrated: boolean;
  surveys: Survey[];
  masuk: (email: string, kataSandi: string) => { ok: boolean; pesan?: string };
  daftar: (data: {
    nama: string;
    email: string;
    kataSandi: string;
    peran: Role;
    usaha?: string;
  }) => { ok: boolean; pesan?: string };
  keluar: () => void;
  ubahPeran: (peran: Role) => void;
  ubahProfil: (data: { nama?: string; usaha?: string; kataSandi?: string }) => void;
  buatSurvei: (data: NewSurvey) => string;
  ubahStatus: (id: string, status: SurveyStatus) => void;
  kirimRespons: (surveyId: string, r: Omit<Response, "id" | "surveyId" | "waktu">) => void;
  surveiSaya: Survey[];
  trialTerpakai: number;
  sisaTrial: number;
  statistik: {
    jumlahSurvei: number;
    jumlahRespons: number;
    belumSelesai: number;
    rataSkor: number;
  };
};

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore harus dipakai di dalam StoreProvider");
  return c;
}

let counter = 100;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [surveys, setSurveys] = useState<Survey[]>(seedSurveys);
  const [trial, setTrial] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("validasa.user");
      if (raw) setUser(JSON.parse(raw));
      const t = localStorage.getItem("validasa.trial");
      if (t) setTrial(JSON.parse(t));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) localStorage.setItem("validasa.user", JSON.stringify(user));
      else localStorage.removeItem("validasa.user");
    } catch {}
  }, [user, hydrated]);

  const masuk: Store["masuk"] = (email, kataSandi) => {
    const u = seedUsers.find(
      (x) => x.email.toLowerCase() === email.toLowerCase() && x.kataSandi === kataSandi,
    );
    if (!u) return { ok: false, pesan: "Email atau kata sandi belum cocok." };
    setUser(u);
    return { ok: true };
  };

  const daftar: Store["daftar"] = (data) => {
    if (seedUsers.some((x) => x.email.toLowerCase() === data.email.toLowerCase()))
      return { ok: false, pesan: "Email ini sudah terdaftar." };
    const u: User = {
      id: "u" + ++counter,
      nama: data.nama,
      email: data.email,
      kataSandi: data.kataSandi,
      peran: data.peran,
      usaha: data.usaha,
      bergabung: new Date().toISOString().slice(0, 10),
    };
    seedUsers.push(u);
    setUser(u);
    return { ok: true };
  };

  const keluar = () => setUser(null);

  const ubahPeran = (peran: Role) =>
    setUser((u) => (u ? { ...u, peran } : u));

  const ubahProfil: Store["ubahProfil"] = (data) =>
    setUser((u) => (u ? { ...u, ...data } : u));

  const buatSurvei: Store["buatSurvei"] = (data) => {
    const id = "s" + ++counter;
    const s: Survey = {
      id,
      judul: data.judul,
      umkm: user?.usaha || user?.nama || "Usaha baru",
      ownerId: user?.id || "ext",
      hipotesis: data.hipotesis,
      segmen: data.segmen,
      hargaMin: data.hargaMin,
      hargaMax: data.hargaMax,
      status: "draft",
      dibuat: new Date().toISOString().slice(0, 10),
      target: 30,
      pertanyaan: data.pertanyaan,
      respons: [],
    };
    setSurveys((prev) => [s, ...prev]);
    const uid = user?.id || "ext";
    setTrial((prev) => ({ ...prev, [uid]: (prev[uid] || 0) + 1 }));
    try { localStorage.setItem("validasa.trial", JSON.stringify({ ...trial, [uid]: (trial[uid] || 0) + 1 })); } catch {}
    return id;
  };

  const trialTerpakai = user ? trial[user.id] || 0 : 0;
  const sisaTrial = Math.max(0, 3 - trialTerpakai);

  const ubahStatus: Store["ubahStatus"] = (id, status) =>
    setSurveys((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));

  const kirimRespons: Store["kirimRespons"] = (surveyId, r) => {
    const res: Response = {
      ...r,
      id: `${surveyId}-r${Date.now()}`,
      surveyId,
      waktu: new Date().toISOString().slice(0, 10),
    };
    setSurveys((prev) =>
      prev.map((s) =>
        s.id === surveyId ? { ...s, respons: [...s.respons, res] } : s,
      ),
    );
  };

  const surveiSaya = useMemo(
    () => (user ? surveys.filter((s) => s.ownerId === user.id) : []),
    [surveys, user],
  );

  const statistik = useMemo(() => {
    const milik = surveiSaya;
    const semua = milik.reduce((a, s) => a + s.respons.length, 0);
    const skor = milik.flatMap((s) => s.respons.map((r) => r.skor));
    return {
      jumlahSurvei: milik.length,
      jumlahRespons: semua,
      belumSelesai: milik.filter((s) => s.status !== "ditutup").length,
      rataSkor: skor.length ? skor.reduce((a, b) => a + b, 0) / skor.length : 0,
    };
  }, [surveiSaya]);

  const value: Store = {
    user,
    hydrated,
    surveys,
    masuk,
    daftar,
    keluar,
    ubahPeran,
    ubahProfil,
    buatSurvei,
    ubahStatus,
    kirimRespons,
    surveiSaya,
    trialTerpakai,
    sisaTrial,
    statistik,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export { templatePertanyaan };
