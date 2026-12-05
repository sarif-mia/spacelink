import { useLanguage } from "../i18n/LanguageContext";
import logo from "../assets/logo.jpg";
import { NAV } from "./Header";
import {
  developerUrl,
  email,
  facebookUrl,
  mapUrl,
  paymentNumber,
  supportPhone,
  supportPhone2,
  waLink,
  waLocal,
} from "../data/contact";

const CLIENTS = [
  { key: "happy_pizza", icon: "🍕", color: "#EE3124", bg: "#FFF1F0", special: true },
  { key: "happy_banks", icon: "🏦", color: "#1E3A8A", bg: "#EFF6FF" },
  { key: "happy_hosp", icon: "🏥", color: "#DC2626", bg: "#FEF2F2" },
  { key: "happy_schools", icon: "🎓", color: "#047857", bg: "#ECFDF5" },
  { key: "happy_agency", icon: "💼", color: "#7C3AED", bg: "#F5F3FF" },
  { key: "happy_market", icon: "🛒", color: "#C2410C", bg: "#FFF7ED" },
];

const Icon = {
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
  ),
  whatsapp: (
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
  ),
  mail: (
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2zm8 7 8-5H4l8 5zm0 2L4 8v10h16V8l-8 5z" />
  ),
  pin: (
    <path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
  ),
  facebook: (
    <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
  ),
  up: <path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z" />,
};

function Svg({ name, className = "w-[18px] h-[18px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {Icon[name]}
    </svg>
  );
}

function ClientCard({ item, label, className = "" }) {
  return (
    <div
      className={`rounded-[18px] flex items-center gap-3 px-4 transition-transform hover:-translate-y-1 ${
        item.special
          ? "bg-[#D62B1F] text-white ring-2 ring-white/20"
          : "bg-white text-[#1E1B4B]"
      } ${className}`}
    >
      <div
        className="w-11 h-11 shrink-0 rounded-[12px] flex items-center justify-center text-[22px]"
        style={{ background: item.special ? "#fff" : item.bg }}
      >
        {item.icon}
      </div>
      <span
        className="min-w-0 font-black text-[14px] leading-tight [overflow-wrap:anywhere]"
        style={item.special ? undefined : { color: item.color }}
      >
        {label}
      </span>
    </div>
  );
}

function ColTitle({ children }) {
  return (
    <h4 className="text-[12px] font-black tracking-[0.18em] uppercase text-[#A78BFA] mb-5">
      {children}
    </h4>
  );
}

export default function Footer() {
  const { tr, bnN } = useLanguage();

  const goTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  const socials = [
    { name: "facebook", href: facebookUrl, label: "Facebook", hover: "hover:bg-[#1877F2]" },
    { name: "whatsapp", href: waLink(), label: "WhatsApp", hover: "hover:bg-[#25D366]" },
    { name: "mail", href: `mailto:${email}`, label: "Email", hover: "hover:bg-[#7C3AED]" },
  ];

  const contacts = [
    { icon: "phone", href: `tel:${supportPhone.tel}`, text: supportPhone.display },
    { icon: "phone", href: `tel:${supportPhone2.tel}`, text: supportPhone2.display },
    { icon: "whatsapp", href: waLink(), text: waLocal, external: true },
    { icon: "mail", href: `mailto:${email}`, text: email },
  ];

  return (
    <footer className="relative bg-[#0F0E1A] text-white overflow-hidden">
      {/* glow + top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-[#7C3AED]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 pt-12 md:pt-16 pb-8 flex flex-col gap-12 md:gap-14">
        {/* Happy clients */}
        <div className="rounded-[28px] bg-white/[0.04] border border-white/10 p-5 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h3 className="font-black text-[20px] md:text-[22px] tracking-tight">
              {tr("happy_title")}
            </h3>
            <span className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-white/10 border border-white/10 text-[11px] font-black tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              {tr("happy_badge")}
            </span>
          </div>
          <div className="hidden md:block relative overflow-hidden rounded-[20px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="flex marquee-track gap-4 w-max py-1">
              {[...CLIENTS, ...CLIENTS].map((item, i) => (
                <ClientCard
                  key={i}
                  item={item}
                  label={tr(item.key)}
                  className="shrink-0 w-[200px] h-[88px]"
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {CLIENTS.map((item) => (
              <ClientCard key={item.key} item={item} label={tr(item.key)} className="h-[80px] px-3" />
            ))}
          </div>
        </div>

        {/* Main columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3.5">
              <img
                src={logo}
                alt="SpaceLinkBD"
                loading="lazy"
                decoding="async"
                className="w-[52px] h-[52px] rounded-[14px] object-cover bg-white"
              />
              <div>
                <p className="font-black text-[24px] tracking-tight leading-none">SpaceLinkBD</p>
                <p className="mt-1.5 font-extrabold tracking-[0.18em] text-[10px] text-[#A78BFA]">
                  {tr("footer_tag")}
                </p>
              </div>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-white/60 max-w-[320px]">
              <span className="font-bold text-white/90">{tr("slogan")}.</span>{" "}
              {tr("footer_about")}
            </p>
            <p className="mt-6 text-[12px] font-black tracking-[0.18em] uppercase text-white/55">
              {tr("footer_follow")}
            </p>
            <div className="mt-3 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.name === "mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:-translate-y-0.5 hover:border-transparent ${s.hover}`}
                >
                  <Svg name={s.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <ColTitle>{tr("footer_links")}</ColTitle>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-3">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={goTo(item.id)}
                    className="group inline-flex items-center gap-2 text-[14px] font-semibold text-white/70 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] transition-transform group-hover:scale-150" />
                    {tr(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <ColTitle>{tr("footer_contact")}</ColTitle>
            <ul className="flex flex-col gap-3">
              {contacts.map((c) => (
                <li key={c.text}>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-3 text-[14px] font-semibold text-white/80 hover:text-white transition-colors break-all"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-[10px] bg-white/[0.07] flex items-center justify-center text-[#A78BFA] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                      <Svg name={c.icon} className="w-4 h-4" />
                    </span>
                    {c.text}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-3 text-[13px] leading-relaxed text-white/60 hover:text-white transition-colors"
                >
                  <span className="w-8 h-8 shrink-0 rounded-[10px] bg-white/[0.07] flex items-center justify-center text-[#A78BFA] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                    <Svg name="pin" className="w-4 h-4" />
                  </span>
                  {tr("addr_full")}
                </a>
              </li>
            </ul>
          </div>

          {/* Pay bill + hotline */}
          <div className="flex flex-col gap-4">
            <ColTitle>{tr("footer_pay")}</ColTitle>
            <a
              href="#payment"
              onClick={goTo("payment")}
              className="-mt-1 rounded-[20px] bg-gradient-to-br from-[#E2136E] to-[#7C3AED] p-5 hover:brightness-110 transition"
            >
              <p className="text-[11px] font-black tracking-[0.18em] text-white/80">
                {tr("pay_number")}
              </p>
              <p className="mt-1 font-black text-[24px] tracking-tight">{paymentNumber}</p>
              <p className="mt-1 text-[12px] font-bold text-white/80">{tr("footer_pay_note")}</p>
            </a>
            <a
              href={`tel:${supportPhone.tel}`}
              className="rounded-[20px] border border-white/10 bg-white/[0.04] p-5 hover:bg-white/[0.08] transition-colors"
            >
              <p className="flex items-center gap-2 text-[11px] font-black tracking-[0.18em] text-white/50 uppercase">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                {tr("support_hotline")} · 24/7
              </p>
              <p className="mt-1 font-black text-[22px] tracking-tight">{supportPhone.display}</p>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-5">
          <p className="text-[13px] font-semibold text-white/55">{tr("footer_copy").replace("{year}", bnN(new Date().getFullYear()))}</p>
          <div className="flex items-center gap-3">
            <div className="relative rounded-full p-[1.5px] shine-border">
              <div className="rounded-full bg-[#0F0E1A] px-5 py-2.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
                <span className="font-black text-[12px] tracking-wide text-[#FFD700]">
                  {tr("dev_by")}{" "}
                  <a
                    href={developerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Sarif
                  </a>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={tr("back_top")}
              title={tr("back_top")}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#7C3AED] hover:-translate-y-0.5 transition-all"
            >
              <Svg name="up" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
