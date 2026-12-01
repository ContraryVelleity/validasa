import { rupiah } from "./utils";

export type Role = "umkm" | "penilai";
export type SurveyStatus = "draft" | "aktif" | "ditutup";

export type QuestionType = "rating" | "choice" | "text" | "price";
export type Question = {
  id: string;
  type: QuestionType;
  label: string;
  options?: string[];
  required?: boolean;
};

export type Response = {
  id: string;
  surveyId: string;
  nama: string;
  skor: number; // penerimaan rasa 1..5
  harga: number; // harga wajar yang dipilih
  alasan: string;
  kesediaan: "mau" | "mungkin" | "tidak";
  waktu: string;
};

export type Survey = {
  id: string;
  judul: string;
  umkm: string;
  ownerId: string;
  hipotesis: string;
  segmen: string;
  hargaMin: number;
  hargaMax: number;
  status: SurveyStatus;
  dibuat: string;
  target: number;
  pertanyaan: Question[];
  respons: Response[];
};

export type User = {
  id: string;
  nama: string;
  email: string;
  kataSandi: string;
  peran: Role;
  usaha?: string;
  bergabung: string;
};

export type Aktivitas = { waktu: string; teks: string };

/* ── pengguna ─────────────────────────────────────────── */
export const users: User[] = [
  {
    id: "u1",
    nama: "Rani Wijaya",
    email: "rani@kopisenja.id",
    kataSandi: "kopi1234",
    peran: "umkm",
    usaha: "Kopi Senja",
    bergabung: "2026-01-12",
  },
  {
    id: "u2",
    nama: "Bagas Pratama",
    email: "bagas@gmail.com",
    kataSandi: "penilai1234",
    peran: "penilai",
    bergabung: "2026-02-03",
  },
];

/* ── template pertanyaan bawaan ───────────────────────── */
export const templatePertanyaan: Question[] = [
  { id: "q1", type: "rating", label: "Seberapa menarik konsep rasa ini bagi Anda?", required: true },
  {
    id: "q2",
    type: "choice",
    label: "Rasa seperti apa yang paling Anda cari dari konsep ini?",
    options: ["Manis dominan", "Gurih dominan", "Pedas", "Segar", "Pahit ringan"],
    required: true,
  },
  {
    id: "q3",
    type: "price",
    label: "Berapa harga yang menurut Anda wajar untuk satu porsi?",
    required: true,
  },
  { id: "q4", type: "text", label: "Apa alasan utama Anda memilih jawaban di atas?" },
  {
    id: "q5",
    type: "choice",
    label: "Seberapa besar kemungkinan Anda mencoba produk ini?",
    options: ["Pasti mencoba", "Mungkin mencoba", "Tidak tertarik"],
    required: true,
  },
];

/* ── pembuat respons yang terasa nyata ────────────────── */
const namaResponden = [
  "Dimas", "Sari", "Andi", "Nadia", "Rizky", "Putri", "Fajar", "Ayu",
  "Tio", "Lestari", "Hendra", "Maya", "Gilang", "Wulan", "Reza", "Intan",
];

function buatRespons(
  surveyId: string,
  jumlah: number,
  seedSkor: number,
  alasan: string[],
  rentangHarga: [number, number],
): Response[] {
  const out: Response[] = [];
  for (let i = 0; i < jumlah; i++) {
    const s = ((i * 7 + seedSkor * 3) % 5) + 1;
    const skor = Math.min(5, Math.max(3, Math.round((s + seedSkor) / 2)));
    const harga =
      rentangHarga[0] + ((i * 137) % (rentangHarga[1] - rentangHarga[0]));
    const kesediaan: Response["kesediaan"] =
      skor >= 4 ? "mau" : skor === 3 ? "mungkin" : "tidak";
    out.push({
      id: `${surveyId}-r${i + 1}`,
      surveyId,
      nama: namaResponden[i % namaResponden.length],
      skor,
      harga: Math.round(harga / 500) * 500,
      alasan: alasan[i % alasan.length],
      kesediaan,
      waktu: `2026-03-${String((i % 27) + 1).padStart(2, "0")}`,
    });
  }
  return out;
}

/* ── survei ───────────────────────────────────────────── */
export const surveys: Survey[] = [
  {
    id: "s1",
    judul: "Es kopi aren susu",
    umkm: "Kopi Senja",
    ownerId: "u1",
    hipotesis:
      "Pekerja kantor usia 22 sampai 35 tahun mencari es kopi yang manisnya pas dengan harga di bawah Rp20.000.",
    segmen: "Pekerja kantor",
    hargaMin: 15000,
    hargaMax: 20000,
    status: "aktif",
    dibuat: "2026-03-04",
    target: 40,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s1", 34, 4, [
      "Konsep manis arennya terdengar pas, tidak berlebihan.",
      "Harganya masuk akal untuk ukuran segini.",
      "Saya memang cari kopi yang tidak terlalu pahit.",
      "Kelihatannya cocok buat teman ngantor.",
      "Penasaran, tapi khawatir konsepnya terlalu manis.",
    ], [15000, 20000]),
  },
  {
    id: "s2",
    judul: "Keripik pisang pedas manis",
    umkm: "Dapur Rempah",
    ownerId: "ext2",
    hipotesis:
      "Anak kos dan pekerja muda suka camilan pedas manis yang renyah dengan harga Rp12.000 sampai Rp16.000.",
    segmen: "Anak kos dan pekerja muda",
    hargaMin: 12000,
    hargaMax: 16000,
    status: "ditutup",
    dibuat: "2026-02-10",
    target: 30,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s2", 28, 5, [
      "Kombinasi pedas manisnya terdengar pas, tidak berlebihan.",
      "Suka camilan yang konsepnya renyah dan tidak berminyak.",
      "Cocok buat ngemil sambil kerja.",
      "Harga segini pas di kantong.",
      "Level pedas yang ditawarkan terdengar pas buat saya.",
    ], [12000, 16000]),
  },
  {
    id: "s3",
    judul: "Sambal bawang level 3",
    umkm: "Sambal Bu Tini",
    ownerId: "ext3",
    hipotesis:
      "Pecinta pedas di kota besar ingin sambal bawang dengan tingkat pedas yang bisa dipilih dan tahan lama.",
    segmen: "Pecinta pedas",
    hargaMin: 20000,
    hargaMax: 28000,
    status: "aktif",
    dibuat: "2026-03-12",
    target: 35,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s3", 22, 3, [
      "Konsep pedasnya terdengar nendang tapi tetap enak.",
      "Saya suka level yang bisa dipilih.",
      "Klaimnya awet dan tidak cepat basi, itu yang saya cari.",
      "Harganya sedikit mahal buat saya.",
      "Idenya dengan aroma bawang yang kuat bikin penasaran.",
    ], [20000, 28000]),
  },
  {
    id: "s4",
    judul: "Brownies kukus pandan",
    umkm: "Manis Bakery",
    ownerId: "ext4",
    hipotesis:
      "Ibu muda mencari dessert rumahan yang tidak terlalu manis untuk camilan anak dengan harga terjangkau.",
    segmen: "Ibu muda",
    hargaMin: 10000,
    hargaMax: 15000,
    status: "draft",
    dibuat: "2026-03-18",
    target: 25,
    pertanyaan: templatePertanyaan,
    respons: [],
  },
  {
    id: "s5",
    judul: "Teh talua original",
    umkm: "Teh Talua Mak Syarif",
    ownerId: "ext5",
    hipotesis:
      "Mahasiswa perantau rindu minuman khas dan mau mencoba teh talua kemasan dengan harga Rp12.000.",
    segmen: "Mahasiswa",
    hargaMin: 11000,
    hargaMax: 15000,
    status: "aktif",
    dibuat: "2026-03-08",
    target: 30,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s5", 19, 4, [
      "Konsepnya unik, belum pernah saya coba sebelumnya.",
      "Cocok buat yang rindu masakan rumah.",
      "Harganya pas buat mahasiswa.",
      "Kelihatannya menarik buat di-foto.",
      "Saya penasaran seperti apa rasanya nanti.",
    ], [11000, 15000]),
  },
  {
    id: "s6",
    judul: "Ayam geprek sambal matah",
    umkm: "Geprek Nusantara",
    ownerId: "ext6",
    hipotesis:
      "Karyawan cari makan siang yang mengenyangkan dengan sambal segar di kisaran Rp15.000.",
    segmen: "Karyawan",
    hargaMin: 13000,
    hargaMax: 18000,
    status: "aktif",
    dibuat: "2026-03-15",
    target: 40,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s6", 26, 4, [
      "Sambal matahnya terdengar segar dan wangi.",
      "Porsinya pas buat makan siang.",
      "Konsep ayam yang empuk dan gurih terdengar menggugah.",
      "Harganya cocok buat harian.",
      "Pilihan level pedasnya menarik buat saya.",
    ], [13000, 18000]),
  },
  {
    id: "s7",
    judul: "Es kopi susu kotak",
    umkm: "Kopi Senja",
    ownerId: "u1",
    hipotesis:
      "Mahasiswa dan pekerja ingin es kopi susu yang praktis dibawa dengan harga Rp14.000.",
    segmen: "Mahasiswa dan pekerja",
    hargaMin: 12000,
    hargaMax: 17000,
    status: "aktif",
    dibuat: "2026-03-20",
    target: 35,
    pertanyaan: templatePertanyaan,
    respons: buatRespons("s7", 21, 4, [
      "Praktis dibawa dan tidak tumpah.",
      "Harganya pas buat mahasiswa.",
      "Suka konsep kopi susu yang kopinya tetap berasa.",
      "Kemasannya menarik.",
      "Ukuran porsinya pas.",
    ], [12000, 17000]),
  },
  {
    id: "s8",
    judul: "Kopi susu pandan",
    umkm: "Kopi Senja",
    ownerId: "u1",
    hipotesis:
      "Pelanggan yang suka rasa unik tertarik pada perpaduan kopi susu dan pandan di harga Rp18.000.",
    segmen: "Penikmat rasa unik",
    hargaMin: 16000,
    hargaMax: 21000,
    status: "draft",
    dibuat: "2026-03-22",
    target: 30,
    pertanyaan: templatePertanyaan,
    respons: [],
  },
];

/* ── laporan FIT siap pakai untuk hasil survei ────────── */
export type Fit = {
  temuan: string;
  interpretasi: string;
  tindakan: string;
  keputusan: "lanjut" | "sesuaikan" | "batalkan";
};

export function hitungFit(s: Survey): Fit {
  const r = s.respons;
  const n = r.length;
  if (n === 0) {
    return {
      temuan: "Belum ada respons yang masuk.",
      interpretasi: "Pola belum bisa dibaca sebelum jumlah respons cukup.",
      tindakan: "Sebarkan survei ke target pasar lebih luas.",
      keputusan: "sesuaikan",
    };
  }
  const rataSkor = r.reduce((a, b) => a + b.skor, 0) / n;
  const mau = r.filter((x) => x.kesediaan === "mau").length / n;
  const rataHarga = r.reduce((a, b) => a + b.harga, 0) / n;

  if (rataSkor >= 4 && mau >= 0.6) {
    return {
      temuan: `Rasa diterima baik dengan rata-rata skor ${rataSkor.toFixed(1)} dan ${Math.round(mau * 100)}% responden siap mencoba.`,
      interpretasi:
        "Konsep rasa ini nyambung dengan target pasar dan harganya dianggap wajar.",
      tindakan: "Lanjut ke produksi terbatas dengan jumlah bahan yang terukur.",
      keputusan: "lanjut",
    };
  }
  if (rataSkor >= 3) {
    return {
      temuan: `Minat masih ada dengan rata-rata skor ${rataSkor.toFixed(1)}, tetapi harga wajar berkumpul di sekitar ${rupiah(Math.round(rataHarga / 500) * 500)}.`,
      interpretasi:
        "Konsepnya menarik, tetapi ada satu hal yang mengganjal, biasanya rasa atau harga.",
      tindakan: "Sesuaikan satu variabel, lalu uji lagi ke target pasar yang sama.",
      keputusan: "sesuaikan",
    };
  }
  return {
    temuan: `Rata-rata skor hanya ${rataSkor.toFixed(1)} dan sedikit yang siap mencoba.`,
    interpretasi: "Konsep ini belum menjawab kebutuhan target pasar.",
    tindakan: "Batalkan konsep ini dan ganti dengan arah rasa yang lain.",
    keputusan: "batalkan",
  };
}

/* ── aktivitas akun ───────────────────────────────────── */
export const aktivitas: Aktivitas[] = [
  { waktu: "2026-03-18 09:24", teks: "Membuat survei Brownies kukus pandan" },
  { waktu: "2026-03-17 16:02", teks: "Menutup survei Keripik pisang pedas manis" },
  { waktu: "2026-03-16 11:40", teks: "Membaca laporan FIT Es kopi aren susu" },
  { waktu: "2026-03-15 08:15", teks: "Menerbitkan survei Ayam geprek sambal matah" },
  { waktu: "2026-03-12 19:30", teks: "Mengubah segmen target pada Sambal bawang level 3" },
];

/* ── data ringkas bukti survei awal (Q1 sampai Q10) ───── */
export type ButirBukti = {
  q: string;
  pertanyaan: string;
  temuan: string;
  persen: number;
  rincian: { label: string; nilai: number }[];
};

export const buktiSurvei: ButirBukti[] = [
  {
    q: "Q1",
    pertanyaan: "Bagaimana Anda biasanya menguji rasa produk baru?",
    temuan: "Polling media sosial dan langsung jual masih jadi cara paling umum.",
    persen: 65.4,
    rincian: [
      { label: "Polling Instagram atau WhatsApp", nilai: 38 },
      { label: "Langsung jual tanpa uji", nilai: 27.4 },
      { label: "Kuesioner terstruktur", nilai: 21 },
      { label: "Lainnya", nilai: 13.6 },
    ],
  },
  {
    q: "Q2",
    pertanyaan: "Pernahkah Anda rugi bahan baku karena produk tidak laku?",
    temuan: "Sebagian besar responden pernah rugi bahan baku minimal sekali.",
    persen: 82.7,
    rincian: [
      { label: "Pernah, sekali", nilai: 44 },
      { label: "Pernah, lebih dari sekali", nilai: 38.7 },
      { label: "Belum pernah", nilai: 17.3 },
    ],
  },
  {
    q: "Q3",
    pertanyaan: "Apa tantangan terbesar saat menguji rasa?",
    temuan: "Waktu dan alat kuesioner jadi kendala tertinggi.",
    persen: 32.7,
    rincian: [
      { label: "Tidak punya waktu dan alat", nilai: 32.7 },
      { label: "Sulit dapat responden tepat", nilai: 28 },
      { label: "Bingung menyusun pertanyaan", nilai: 22 },
      { label: "Biaya", nilai: 17.3 },
    ],
  },
  {
    q: "Q4",
    pertanyaan: "Seberapa penting opini jujur sebelum produksi banyak?",
    temuan: "Lebih dari separuh responden menilai penting atau sangat penting.",
    persen: 57.7,
    rincian: [
      { label: "Penting atau sangat penting", nilai: 57.7 },
      { label: "Cukup penting", nilai: 25 },
      { label: "Tidak penting", nilai: 17.3 },
    ],
  },
  {
    q: "Q5",
    pertanyaan: "Apa penyebab bisnis terasa stagnan?",
    temuan: "Kurang inovasi karena takut gagal jadi faktor utama.",
    persen: 41,
    rincian: [
      { label: "Takut gagal saat berinovasi", nilai: 41 },
      { label: "Harga tidak sesuai ekspektasi", nilai: 27 },
      { label: "Rasa tidak relevan", nilai: 19 },
      { label: "Pemasaran meleset", nilai: 13 },
    ],
  },
  {
    q: "Q6",
    pertanyaan: "Seberapa tertarik Anda pada web untuk menguji ide rasa?",
    temuan: "Sinyal ketertarikan awal cukup kuat, apalagi bila dihitung yang cukup tertarik.",
    persen: 48.1,
    rincian: [
      { label: "Tertarik atau sangat tertarik", nilai: 48.1 },
      { label: "Cukup tertarik", nilai: 17.3 },
      { label: "Kurang tertarik", nilai: 34.6 },
    ],
  },
  {
    q: "Q7",
    pertanyaan: "Berapa kerugian yang dianggap wajar jika produk gagal?",
    temuan: "Jawaban tersebar di semua rentang kerugian.",
    persen: 35,
    rincian: [
      { label: "Di bawah Rp500 ribu", nilai: 35 },
      { label: "Rp500 ribu sampai Rp1 juta", nilai: 30 },
      { label: "Di atas Rp1 juta", nilai: 20 },
      { label: "Tidak seharusnya rugi", nilai: 15 },
    ],
  },
  {
    q: "Q8",
    pertanyaan: "Fitur apa yang paling Anda butuhkan?",
    temuan: "Paket lengkap jadi jawaban terbanyak, diikuti masukan jujur dari target pasar.",
    persen: 42,
    rincian: [
      { label: "Semua fitur (paket lengkap)", nilai: 42 },
      { label: "Masukan jujur target pasar", nilai: 26 },
      { label: "Uji rasa tanpa produksi banyak", nilai: 20 },
      { label: "Mengetahui harga wajar", nilai: 12 },
    ],
  },
  {
    q: "Q9",
    pertanyaan: "Dari mana Anda biasanya mendapat ide perbaikan produk?",
    temuan: "Komentar pelanggan langsung jadi sumber utama.",
    persen: 47,
    rincian: [
      { label: "Komentar pelanggan langsung", nilai: 47 },
      { label: "Coba-coba sendiri", nilai: 28 },
      { label: "Komunitas sesama usaha", nilai: 15 },
      { label: "Media sosial", nilai: 10 },
    ],
  },
  {
    q: "Q10",
    pertanyaan: "Seberapa sering Anda mengevaluasi produk yang sudah berjalan?",
    temuan: "Evaluasi masih jarang dilakukan secara teratur.",
    persen: 30.8,
    rincian: [
      { label: "Jarang atau tidak pernah", nilai: 30.8 },
      { label: "Beberapa bulan sekali", nilai: 34 },
      { label: "Setiap bulan", nilai: 24 },
      { label: "Setiap minggu", nilai: 11.2 },
    ],
  },
];

export const insightUtama = [
  {
    angka: "65,4%",
    judul: "Uji rasa belum sistematis",
    isi: "Polling media sosial dan langsung jual masih jadi cara paling umum, sekaligus yang paling berisiko.",
  },
  {
    angka: "32,7%",
    judul: "Waktu dan alat terbatas",
    isi: "Menyusun kuesioner terasa merepotkan, jadi validasi sering dilewati.",
  },
  {
    angka: "48,1%",
    judul: "Sinyal ketertarikan awal",
    isi: "Menjadi 65,4% bila dihitung bersama yang cukup tertarik pada web uji ide rasa.",
  },
];
