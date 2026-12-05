import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import logo from "../assets/logo.jpg";
import { supportPhone, waLink } from "../data/contact";

export const NAV = [
  { id: "why", labelKey: "nav_why" },
  { id: "packages", labelKey: "nav_packages" },
  { id: "media", labelKey: "nav_media" },
  { id: "coverage", labelKey: "nav_coverage" },
  { id: "services", labelKey: "nav_services" },
  { id: "payment", labelKey: "nav_payment" },
];

export default function Header() {
  const { lang, setLang, tr } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  // While the mobile menu is open: lock page scroll, close on Escape,
  // and close if the screen grows to desktop width (where the menu is hidden).
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  // Close the mobile menu first, then scroll once the header has collapsed,
  // so the section doesn't end up under (or past) the sticky header.
  const goTo = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView();
        history.replaceState(null, "", `#${id}`);
      }),
    );
  };
  return (
    <>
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
          <nav aria-label="Main" className="hidden lg:flex items-center gap-6">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[13px] font-bold tracking-wide text-[#1E1B4B]/80 hover:text-[#7C3AED] transition-colors"
              >
                {tr(item.labelKey)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
            <div className="hidden md:flex items-center rounded-full bg-[#1E1B4B] px-1.5 py-1 gap-1 shadow-[0_8px_24px_rgba(30,27,75,0.25)]">
              <a
                href={`tel:${supportPhone.tel}`}
                className="h-[34px] px-4 rounded-full bg-white text-[#1E1B4B] font-black text-[13px] flex items-center hover:bg-[#F5F3FF] transition-colors"
              >
                <span className="sl-sup-label">{tr("support")}</span>
                {supportPhone.display}
              </a>
            </div>
            <div className="hidden sm:flex md:hidden items-center rounded-full bg-[#1E1B4B] p-1 gap-1">
              <a
                href={`tel:${supportPhone.tel}`}
                className="h-[32px] px-3 rounded-full bg-white text-[#1E1B4B] font-black text-[11px] flex items-center"
              >
                {tr("support")}
              </a>
            </div>
            <button
              onClick={() => setLang((prev) => (prev === "en" ? "bn" : "en"))}
              aria-label={lang === "en" ? "বাংলায় দেখুন" : "Switch to English"}
              className="h-[38px] md:h-[42px] px-3 md:px-4 rounded-full border border-black/10 bg-white flex items-center gap-1.5 whitespace-nowrap font-extrabold text-[12px] md:text-[13px] hover:bg-black/5 transition-colors"
            >
              {"\uD83C\uDF10 "}
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden w-[38px] h-[38px] rounded-full bg-white border border-black/10 flex items-center justify-center"
            >
              <span aria-hidden="true" className="text-[18px] font-black">
                {menuOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>
      </header>
      {/* Full-screen mobile menu. Rendered outside <header>: the header's
        backdrop blur would otherwise trap this fixed panel inside it. */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="sl-mobile-menu lg:hidden fixed inset-x-0 bottom-0 z-[60] bg-[#FFFEFB] overflow-y-auto overscroll-contain"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto max-w-[640px] px-4 pt-4 pb-10 flex flex-col gap-2"
          >
            <a
              href={`tel:${supportPhone.tel}`}
              className="h-[48px] mb-2 rounded-full bg-[#1E1B4B] text-white font-black text-[14px] flex items-center justify-center shadow-[0_8px_24px_rgba(30,27,75,0.25)]"
            >
              {tr("support")}
              {` ${supportPhone.display}`}
            </a>
            {NAV.map((item) => (
              <a
                key={item.id}
                onClick={goTo(item.id)}
                href={`#${item.id}`}
                className="py-3.5 px-5 rounded-2xl bg-black/[0.04] font-bold text-[16px] flex items-center justify-between active:bg-black/[0.08] transition-colors"
              >
                {tr(item.labelKey)}
                <span aria-hidden="true" className="text-[#7C3AED] text-[18px]">
                  ›
                </span>
              </a>
            ))}
            <a
              href={waLink("Hello SpaceLinkBD I need connection")}
              className="h-[48px] mt-3 rounded-full bg-[#0F7B5F] text-white font-black text-[14px] flex items-center justify-center shadow-[0_8px_20px_rgba(37,211,102,0.3)]"
            >
              {tr("loc_wa")}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
