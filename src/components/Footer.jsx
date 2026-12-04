import { useLanguage } from "../i18n/LanguageContext";
import logo from "../assets/logo.jpg";
import { developerUrl, supportPhone } from "../data/contact";

export default function Footer() {
  const { tr } = useLanguage();
  return (
    <footer className="bg-[#0F0E1A] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 py-10 md:py-14 flex flex-col gap-10">
        <div className="rounded-[32px] bg-white/[0.04] border border-white/10 p-6 md:p-8 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div
              className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{
                animation: "speedLine 3s linear infinite",
              }}
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h3
              className="font-black text-[20px] tracking-tight"
              style={{
                fontWeight: 900,
              }}
            >
              {tr("happy_title")}
            </h3>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-[11px] font-black tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />{" "}
              {tr("happy_badge")}
            </span>
          </div>
          <div className="relative overflow-hidden rounded-[20px]">
            <div className="hidden md:flex marquee-track gap-4 w-max">
              {[
                {
                  label: tr("happy_pizza"),
                  icon: "\uD83C\uDF55",
                  color: "#EE3124",
                  bg: "#FFF1F0",
                  special: !0,
                  sub: "Pizza Hut",
                },
                {
                  label: tr("happy_banks"),
                  icon: "\uD83C\uDFE6",
                  color: "#1E3A8A",
                  bg: "#EFF6FF",
                  special: !1,
                },
                {
                  label: tr("happy_hosp"),
                  icon: "\uD83C\uDFE5",
                  color: "#DC2626",
                  bg: "#FEF2F2",
                  special: !1,
                },
                {
                  label: tr("happy_schools"),
                  icon: "\uD83C\uDF93",
                  color: "#059669",
                  bg: "#ECFDF5",
                  special: !1,
                },
                {
                  label: tr("happy_agency"),
                  icon: "\uD83D\uDCBC",
                  color: "#7C3AED",
                  bg: "#F5F3FF",
                  special: !1,
                },
                {
                  label: tr("happy_market"),
                  icon: "\uD83D\uDED2",
                  color: "#EA580C",
                  bg: "#FFF7ED",
                  special: !1,
                },
              ]
                .concat([
                  {
                    label: tr("happy_pizza"),
                    icon: "\uD83C\uDF55",
                    color: "#EE3124",
                    bg: "#FFF1F0",
                    special: !0,
                    sub: "Pizza Hut",
                  },
                  {
                    label: tr("happy_banks"),
                    icon: "\uD83C\uDFE6",
                    color: "#1E3A8A",
                    bg: "#EFF6FF",
                    special: !1,
                  },
                  {
                    label: tr("happy_hosp"),
                    icon: "\uD83C\uDFE5",
                    color: "#DC2626",
                    bg: "#FEF2F2",
                    special: !1,
                  },
                  {
                    label: tr("happy_schools"),
                    icon: "\uD83C\uDF93",
                    color: "#059669",
                    bg: "#ECFDF5",
                    special: !1,
                  },
                  {
                    label: tr("happy_agency"),
                    icon: "\uD83D\uDCBC",
                    color: "#7C3AED",
                    bg: "#F5F3FF",
                    special: !1,
                  },
                  {
                    label: tr("happy_market"),
                    icon: "\uD83D\uDED2",
                    color: "#EA580C",
                    bg: "#FFF7ED",
                    special: !1,
                  },
                ])
                .map((item, i) => (
                  <div
                    key={`${item.label}-${i}`}
                    className={`shrink-0 w-[190px] h-[96px] rounded-[18px] flex items-center gap-3 px-4 shadow-[0_8px_24px_rgba(0,0,0,0.15)] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)] transition-all ${item.special ? "bg-[#EE3124] text-white border-2 border-white/20" : "bg-white text-[#1E1B4B] border border-black/5"}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-[12px] flex items-center justify-center text-[22px] shrink-0 ${item.special ? "bg-white text-[#EE3124] shadow-[0_4px_12px_rgba(0,0,0,0.2)]" : ""}`}
                      style={
                        !item.special
                          ? {
                              background: item.bg,
                            }
                          : {}
                      }
                    >
                      {item.special ? (
                        <span className="font-black text-[18px] tracking-tight">🍕</span>
                      ) : (
                        item.icon
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={`font-black text-[14px] leading-tight ${item.special ? "text-white" : ""}`}
                        style={
                          item.special
                            ? {}
                            : {
                                color: item.color,
                              }
                        }
                      >
                        {item.special ? "Pizza Hut" : item.label}
                      </span>
                      <span
                        className={`text-[10px] font-bold tracking-wide mt-0.5 ${item.special ? "text-white/80" : "text-black/50"}`}
                      >
                        {item.special ? tr("off_partner") : tr("trusted_client")}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {[
                {
                  label: "Pizza Hut",
                  icon: "\uD83C\uDF55",
                  color: "#EE3124",
                  bg: "#FFF1F0",
                  special: !0,
                },
                {
                  label: tr("happy_banks"),
                  icon: "\uD83C\uDFE6",
                  color: "#1E3A8A",
                  bg: "#EFF6FF",
                },
                {
                  label: tr("happy_hosp"),
                  icon: "\uD83C\uDFE5",
                  color: "#DC2626",
                  bg: "#FEF2F2",
                },
                {
                  label: tr("happy_schools"),
                  icon: "\uD83C\uDF93",
                  color: "#059669",
                  bg: "#ECFDF5",
                },
                {
                  label: tr("happy_agency"),
                  icon: "\uD83D\uDCBC",
                  color: "#7C3AED",
                  bg: "#F5F3FF",
                },
                {
                  label: tr("happy_market"),
                  icon: "\uD83D\uDED2",
                  color: "#EA580C",
                  bg: "#FFF7ED",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`rounded-[18px] h-[88px] flex items-center gap-2.5 px-3 shadow hover:-translate-y-1 transition-transform ${item.special ? "bg-[#EE3124] text-white border-2 border-white/20" : "bg-white text-[#1E1B4B]"}`}
                >
                  <div
                    className={`w-10 h-10 shrink-0 rounded-[12px] flex items-center justify-center text-[20px] ${item.special ? "bg-white" : ""}`}
                    style={
                      !item.special
                        ? {
                            background: item.bg,
                          }
                        : {}
                    }
                  >
                    {item.icon}
                  </div>
                  <span
                    className="min-w-0 font-black text-[13px] leading-tight hyphens-manual [overflow-wrap:anywhere]"
                    style={
                      item.special
                        ? {}
                        : {
                            color: item.color,
                          }
                    }
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="SpaceLinkBD"
              loading="lazy"
              decoding="async"
              className="w-[48px] h-[48px] rounded-[14px] object-cover bg-white"
            />
            <div>
              <p
                className="font-black text-[24px] tracking-tight"
                style={{
                  fontWeight: 900,
                }}
              >
                SpaceLinkBD
              </p>
              <p className="font-extrabold tracking-[0.18em] text-[11px] text-[#A78BFA]">
                {tr("footer_tag")}
              </p>
            </div>
          </div>
          <p className="text-[13px] font-semibold text-white/50 max-w-[320px]">
            {tr("slogan")}
            {tr("slogan_tail")}
            <a href={`tel:${supportPhone.tel}`} className="sl-foot-sup">
              {"\uD83D\uDCDE "}
              {tr("support_hotline")}: {supportPhone.display}
            </a>
          </p>
        </div>
        <div className="h-px bg-white/10" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[13px] font-semibold text-white/40">{tr("footer_copy")}</p>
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
        </div>
      </div>
    </footer>
  );
}
