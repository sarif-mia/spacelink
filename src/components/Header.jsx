import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import logo from "../assets/logo.jpg";

export default function Header() {
  const { lang, setLang, tr } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-[var(--safe-area-inset-top)] z-40 w-full bg-white/85 glass border-b border-black/5">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 h-[72px] md:h-[84px] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 min-w-0">
          <img
            src={logo}
            alt="SpaceLinkBD"
            className="w-[40px] h-[40px] sm:w-[46px] sm:h-[46px] md:w-[52px] md:h-[52px] rounded-[12px] sm:rounded-[14px] object-cover shadow bg-white shrink-0"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span
              className="font-black tracking-tight text-[20px] md:text-[30px] text-[#1E1B4B] truncate"
              style={{
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              SpaceLinkBD
            </span>
            <span className="font-extrabold tracking-[0.1em] sm:tracking-[0.18em] text-[8px] sm:text-[9px] md:text-[11px] text-[#7C3AED] mt-[2px] truncate">
              {tr("footer_tag")}
            </span>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-6">
          {[
            {
              id: "why",
              label: tr("nav_why"),
            },
            {
              id: "packages",
              label: tr("nav_packages"),
            },
            {
              id: "media",
              label: tr("nav_media"),
            },
            {
              id: "coverage",
              label: tr("nav_coverage"),
            },
            {
              id: "services",
              label: tr("nav_services"),
            },
            {
              id: "payment",
              label: tr("nav_payment"),
            },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-[13px] font-bold tracking-wide text-[#1E1B4B]/80 hover:text-[#7C3AED] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
          <div className="hidden md:flex items-center rounded-full bg-[#1E1B4B] px-1.5 py-1 gap-1 shadow-[0_8px_24px_rgba(30,27,75,0.25)]">
            <a
              href="tel:+8809644840180"
              className="h-[34px] px-4 rounded-full bg-white text-[#1E1B4B] font-black text-[13px] flex items-center hover:bg-[#F5F3FF] transition-colors"
            >
              <span className="sl-sup-label">{tr("support")}</span>
              09644-840180
            </a>
          </div>
          <div className="hidden sm:flex md:hidden items-center rounded-full bg-[#1E1B4B] p-1 gap-1">
            <a
              href="tel:+8809644840180"
              className="h-[32px] px-3 rounded-full bg-white text-[#1E1B4B] font-black text-[11px] flex items-center"
            >
              {tr("support")}
            </a>
          </div>
          <button
            onClick={() => setLang((prev) => (prev === "en" ? "bn" : "en"))}
            className="h-[38px] md:h-[42px] px-3 md:px-4 rounded-full border border-black/10 bg-white flex items-center gap-1.5 whitespace-nowrap font-extrabold text-[12px] md:text-[13px] hover:bg-black/5 transition-colors"
          >
            {"\uD83C\uDF10 "}
            {lang === "en" ? "বাংলা" : "EN"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="lg:hidden w-[38px] h-[38px] rounded-full bg-white border border-black/10 flex items-center justify-center"
          >
            <span className="text-[18px] font-black">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden px-4 pb-4 flex flex-col gap-2 bg-white/95 glass border-t border-black/5">
          <div className="flex gap-2 py-2">
            <a
              href="tel:+8809644840180"
              className="flex-1 h-[44px] rounded-full bg-[#1E1B4B] text-white font-black text-[13px] flex items-center justify-center"
            >
              {tr("support")}
              {" 09644-840180"}
            </a>
          </div>
          {[
            {
              id: "why",
              label: tr("nav_why"),
            },
            {
              id: "packages",
              label: tr("nav_packages"),
            },
            {
              id: "media",
              label: tr("nav_media"),
            },
            {
              id: "coverage",
              label: tr("nav_coverage"),
            },
            {
              id: "services",
              label: tr("nav_services"),
            },
            {
              id: "payment",
              label: tr("nav_payment"),
            },
          ].map((item) => (
            <a
              key={item.id}
              onClick={() => setMenuOpen(!1)}
              href={`#${item.id}`}
              className="py-3 px-4 rounded-2xl bg-black/[0.04] font-bold text-[15px]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
