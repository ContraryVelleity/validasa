"use client";
// Mock UI produk VALIDASA — dipakai sebagai visual "the real thing" tiap section.
import { cn } from "@/lib/utils";

/** Jendela aplikasi (app-frame): bar judul + isi UI produk. */
export function AppFrame({ title, sub, children, className }: { title: string; sub?: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={cn("app-frame", className)} data-ui>
      <div className="app-frame__bar">
        <span className="app-frame__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="app-frame__title">validasa <em>/</em> {title}</span>
        {sub ? <span className="app-frame__sub">{sub}</span> : null}
      </div>
      <div className="app-frame__body">{children}</div>
    </figure>
  );
}

/** Form survei: satu pertanyaan + slider (UI isi-survei yang sebenarnya). */
export function QuestionMock() {
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Pertanyaan 4 dari 10</span><span>isi-survei</span></div>
      <p className="ui__q">Rasa yang cukup manis untuk saya.</p>
      <div className="ui__scale">
        {["Sangat tidak setuju", "Netral", "Sangat setuju"].map((l, i) => <span key={l} style={{ gridColumn: i * 2 + 1 }}>{l}</span>)}
      </div>
      <div className="ui__slider"><i style={{ left: "72%" }} /><span className="ui__pick">Setuju</span></div>
      <div className="ui__foot"><span className="pill pill--go">1.284 jawaban masuk</span><span className="ui__mono">74% setuju</span></div>
    </div>
  );
}

/** Panel skor tiga dimensi (rasa / harga / konsep). */
export function ScoreMock() {
  const rows = [["Rasa", 82], ["Minat beli", 74], ["Harga", 68]] as const;
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Panel rasa · skor dimensi</span><span>120 panel</span></div>
      {rows.map(([k, v]) => (
        <div className="ui__meter" key={k}>
          <div className="ui__meter-head"><span>{k}</span><b>{v}</b></div>
          <div className="ui__track"><i style={{ width: `${v}%` }} /></div>
        </div>
      ))}
      <div className="ui__foot"><span className="ui__mono">rata-rata 74</span><span className="ui__mono">skala 0–100</span></div>
    </div>
  );
}

/** Kartu keputusan FIT (keluaran produk yang sebenarnya). */
export function DecisionMock() {
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Laporan FIT</span><span className="pill pill--go">LAYAK UJI LANJUT</span></div>
      <div className="ui__metric"><span>Penerimaan rasa</span><b>82</b></div>
      <div className="ui__metric"><span>Minat beli</span><b>74</b></div>
      <div className="ui__metric"><span>Harga wajar</span><b>Rp 15.000–20.000</b></div>
      <div className="ui__decide">Lanjutkan ke uji pasar kecil</div>
    </div>
  );
}

/** Wizard 3 langkah (UI builder survei). */
export function StepsMock() {
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Buat survei</span><span className="ui__mono">langkah 2 / 3</span></div>
      <ol className="ui__steps">
        {["Definisikan yang diuji", "Rakit pertanyaan", "Bagikan & pantau"].map((s, i) => (
          <li key={s} className={i === 1 ? "is-on" : i < 1 ? "is-done" : ""}><b>{i + 1}</b>{s}</li>
        ))}
      </ol>
      <div className="ui__foot"><span className="ui__mono">otomatis, tanpa ahli statistik</span></div>
    </div>
  );
}

/** Perbandingan cara lama vs VALIDASA. */
export function CompareMock() {
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Dua cara memutuskan</span><span className="ui__mono">banding</span></div>
      <div className="ui__compare">
        <div className="is-old">
          <h4>Cara lama</h4>
          <p>Produk dibuat, dipromosikan lewat konten, lalu berharap ramai.</p>
          <span className="pill">Tebakan</span>
        </div>
        <div className="is-new">
          <h4>VALIDASA</h4>
          <p>Uji rasa, harga, dan konsep ke calon pembeli sebelum produksi.</p>
          <span className="pill pill--go">Bukti</span>
        </div>
      </div>
      <div className="ui__foot"><span className="ui__mono">keputusan dari data, bukan feeling</span></div>
    </div>
  );
}

/** Panel responden / segmen (untuk siapa VALIDASA). */
export function PanelMock() {
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Segmen responden</span><span className="ui__mono">isi-survei</span></div>
      {[['Mahasiswa', 34], ['Pekerja kantor', 29], ['Ibu rumah tangga', 22], ['Lainnya', 15]].map(([k, v]) => (
        <div className="ui__meter" key={k as string}>
          <div className="ui__meter-head"><span>{k}</span><b>{v}%</b></div>
          <div className="ui__track"><i style={{ width: `${v}%` }} /></div>
        </div>
      ))}
      <div className="ui__foot"><span className="pill pill--go">Draf panel tersimpan</span><span className="ui__mono">segmen sesuai produkmu</span></div>
    </div>
  );
}

/** Panel hasil: bar pertanyaan + ringkasan angka. */
export function ResultMock() {
  const rows = [["Rasa yang cukup manis", 74], ["Kemasan menarik", 68], ["Cocok untuk nongkrong", 81]] as const;
  return (
    <div className="ui">
      <div className="ui__row ui__row--muted"><span>Hasil · 52 responden</span><span>status: Draf</span></div>
      {rows.map(([k, v]) => (
        <div className="ui__meter" key={k}>
          <div className="ui__meter-head"><span>{k}</span><b>{v}%</b></div>
          <div className="ui__track"><i style={{ width: `${v}%` }} /></div>
        </div>
      ))}
      <div className="ui__foot"><span className="pill pill--go">Minat beli 74</span><span className="ui__mono">Target 30 · tercapai</span></div>
    </div>
  );
}
