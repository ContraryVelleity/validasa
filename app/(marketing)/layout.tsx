import { MarketingNav, MarketingFooter } from "@/components/shells";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <MarketingNav />
      <main id="konten" className="mkt">{children}</main>
      <MarketingFooter />
    </>
  );
}
