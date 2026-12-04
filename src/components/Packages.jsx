import { useLanguage } from "../i18n/LanguageContext";
import { usePackages } from "../data/packages";
import { rand } from "../lib/random";

export default function Packages() {
  const { lang, tr, bnN } = useLanguage();
  const packages = usePackages();
  return (
    <section id="packages" className="relative bg-[#FFF8F0] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({
          length: 24,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-[#1E1B4B] rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              opacity: 0.15 + rand(i * 5 + 201) * 0.3,
              animation: `twinkle ${2 + rand(i * 5 + 202) * 3}s infinite ${rand(i * 5 + 203) * 2}s`,
            }}
          />
        ))}
        {Array.from({
          length: 5,
        }).map((_, i) => (
          <div
            key={`speed-${i}`}
            className="absolute h-[2px] w-[140px] bg-gradient-to-r from-transparent via-[#7C3AED]/25 to-transparent"
            style={{
              top: `${12 + i * 18}%`,
              left: "-20%",
              animation: `speedLine ${2.5 + i * 0.5}s linear infinite ${i * 0.6}s`,
            }}
          />
        ))}
        <div
          className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-gradient-to-br from-[#FDE68A]/30 to-[#FCA5A5]/20 rounded-full blur-[90px]"
          style={{
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-[40%] right-[-100px] w-[600px] h-[600px] bg-gradient-to-br from-[#A78BFA]/20 to-[#60A5FA]/20 rounded-full blur-[100px]"
          style={{
            animation: "float2 10s ease-in-out infinite",
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.12]"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <path
            d="M100 100 Q300 150 500 100 T900 120 T1100 80"
            stroke="#7C3AED"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8 8"
            style={{
              animation: "fiberDash 8s linear infinite",
            }}
          />
          <path
            d="M0 400 Q400 350 800 400 T1200 380"
            stroke="#F59E0B"
            strokeWidth="1"
            fill="none"
            strokeDasharray="12 12"
            style={{
              animation: "fiberDash 6s linear infinite reverse",
            }}
          />
          <path
            d="M200 700 Q600 650 1000 700"
            stroke="#22C55E"
            strokeWidth="1"
            fill="none"
            strokeDasharray="6 10"
            style={{
              animation: "fiberDash 10s linear infinite",
            }}
          />
        </svg>
        {Array.from({
          length: 7,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-black/[0.04]"
            style={{
              width: 220 + i * 140,
              height: 220 + i * 140,
              left: `${8 + i * 10}%`,
              top: `${2 + i * 6}%`,
              animation: `orbitSpin ${24 + i * 6}s linear infinite`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E1B4B] text-white text-[11px] font-black tracking-widest">
            {tr("pkg_banner")}
          </div>
          <h2
            className="mt-4 font-black text-[36px] md:text-[56px] tracking-tight text-[#1E1B4B]"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("pkg_title")}
          </h2>
          <p className="mt-3 text-[16px] font-semibold text-[#1E1B4B]/60">{tr("pkg_sub")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((item) => (
            <div key={item.name} className="group relative">
              {item.badge && (
                <div
                  className={`absolute -top-3 -right-2 z-10 px-3 py-1 rounded-full text-[10px] font-black tracking-widest shadow-lg ${item.badge.includes("VALUE") ? "bg-[#22C55E] text-black rotate-[8deg]" : item.badge.includes("PREMIUM") ? "bg-[#F59E0B] text-black rotate-[-6deg]" : "bg-[#3B82F6] text-white rotate-[6deg]"}`}
                >
                  {tr(
                    {
                      "BEST VALUE": "pkg_b_value",
                      PREMIUM: "pkg_b_premium",
                      ULTRA: "pkg_b_ultra",
                    }[item.badge],
                  )}
                </div>
              )}
              <div
                className={`absolute -inset-[1px] rounded-[28px] bg-gradient-to-br ${item.glow} opacity-60 group-hover:opacity-100 blur-[0.5px] transition-opacity`}
              />
              <div className="relative rounded-[26px] bg-white border border-black/[0.06] p-6 md:p-7 flex flex-col gap-4 shadow-[0_12px_40px_rgba(0,0,0,0.06)] group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)] group-hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-[140px] h-[140px] pointer-events-none opacity-40">
                  <div
                    className="absolute inset-0 rounded-full border border-dashed"
                    style={{
                      borderColor: item.orbit,
                      animation: "orbitSpin 18s linear infinite",
                    }}
                  />
                  <div
                    className="absolute inset-[18px] rounded-full border border-dotted"
                    style={{
                      borderColor: item.orbit,
                      animation: "orbitSpinRev 12s linear infinite",
                    }}
                  />
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                    style={{
                      background: item.color,
                      boxShadow: `0 0 10px ${item.color}`,
                    }}
                  />
                </div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-[44px] h-[44px] flex items-center justify-center">
                      <div
                        className="absolute inset-0 rounded-full border-2"
                        style={{
                          borderColor: item.color,
                        }}
                      />
                      <div
                        className="absolute inset-[-6px] rounded-full border opacity-40"
                        style={{
                          borderColor: item.orbit,
                          borderStyle: "dashed",
                          animation: "orbitSpin 8s linear infinite",
                        }}
                      >
                        <div
                          className="absolute w-[6px] h-[6px] rounded-full top-[-3px] left-1/2 -translate-x-1/2"
                          style={{
                            background: item.color,
                          }}
                        />
                      </div>
                      <div
                        className="w-[22px] h-[22px] rounded-full shadow-inner group-hover:rotate-[360deg] transition-transform duration-[3s]"
                        style={{
                          background: item.color,
                          boxShadow: `inset -3px -3px 6px rgba(0,0,0,0.3), 0 0 12px ${item.color}80`,
                        }}
                      />
                      {item.name === "Saturn" && (
                        <div
                          className="absolute inset-[8px] rounded-full border-2 rotate-[-20deg] opacity-60"
                          style={{
                            borderColor: item.orbit,
                            animation: "orbitSpinRev 6s linear infinite",
                          }}
                        />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[13px] font-black tracking-[0.14em] text-[#1E1B4B]">
                        {tr("pl_" + item.name).toUpperCase()}
                      </span>
                      <span className="text-[10px] font-bold tracking-widest text-black/40">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                  <span className="text-[22px] group-hover:scale-125 transition-transform">
                    {item.icon}
                  </span>
                </div>
                <div className="relative flex items-baseline gap-2">
                  <span
                    className="font-black text-[42px] leading-none tracking-tight"
                    style={{
                      fontWeight: 900,
                      color: "#1E1B4B",
                      animation: "mbpsPulse 2s ease-in-out infinite",
                    }}
                  >
                    {bnN(item.speed)}
                  </span>
                  <span className="font-bold text-[15px] text-black/40">{item.unit}</span>
                  <span className="ml-auto text-[10px] font-black px-2 py-1 rounded-full bg-black/[0.04] animate-pulse">
                    BDIX 1000
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="font-black text-[26px] tracking-tight"
                    style={{
                      color: item.color,
                      filter: "brightness(0.85)",
                    }}
                  >
                    {bnN(item.price)}
                  </span>
                  <span className="text-[12px] font-bold text-black/40">{tr("per_month")}</span>
                </div>
                <div className="h-px bg-gradient-to-r from-black/10 via-black/5 to-transparent relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#7C3AED]/30 to-transparent w-1/2"
                    style={{
                      animation: "speedLine 2s linear infinite",
                    }}
                  />
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {[
                    {
                      k: "IPv6",
                      i: "\uD83C\uDF10",
                    },
                    {
                      k: "FTP",
                      i: "\uD83D\uDCC1",
                    },
                    {
                      k: tr("feat_gaming"),
                      i: "\uD83C\uDFAE",
                    },
                    {
                      k: "4K",
                      i: "\uD83D\uDCFA",
                    },
                  ].map((sub) => (
                    <li
                      key={sub.k}
                      className="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-black/5 text-[10px] font-extrabold flex items-center gap-1"
                    >
                      <span>{sub.i}</span>
                      {sub.k}
                    </li>
                  ))}
                </ul>
                <a
                  href="#coverage"
                  className="mt-1 h-[44px] rounded-full font-black text-[13px] flex items-center justify-center text-white transition-transform active:scale-[0.98] hover:brightness-110"
                  style={{
                    background: `linear-gradient(135deg, #1E1B4B, ${item.color})`,
                    boxShadow: `0 8px 20px ${item.color}40`,
                  }}
                >
                  {lang === "bn"
                    ? [tr("pl_" + item.name), " বেছে নিন ↗"]
                    : ["Choose ", item.name, " ↗"]}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
