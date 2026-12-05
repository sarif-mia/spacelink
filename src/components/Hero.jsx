import { useLanguage } from "../i18n/LanguageContext";
import logo from "../assets/logo.jpg";
import { rand } from "../lib/random";

export default function Hero() {
  const { tr, bnN } = useLanguage();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-20 w-[360px] h-[360px] bg-[#86EFAC]/40 rounded-full blur-[80px]" />
        <div className="absolute top-20 right-10 w-[420px] h-[420px] bg-[#FDBA74]/40 rounded-full blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[400px] bg-[#C4B5FD]/40 rounded-full blur-[100px]" />
        {Array.from({
          length: 22,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-[#1E1B4B] rounded-full"
            style={{
              left: `${(i * 47) % 100}%`,
              top: `${(i * 29) % 80}%`,
              animation: `twinkle ${2 + rand(i * 7 + 1) * 2}s infinite ${rand(i * 7 + 2) * 2}s`,
              opacity: 0.5 + rand(i * 7 + 3) * 0.5,
            }}
          />
        ))}
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
        >
          <path
            d="M0 200 Q200 100 400 200 T800 180"
            stroke="#7C3AED"
            strokeWidth="2"
            fill="none"
            strokeDasharray="12 8"
            style={{
              animation: "cableGlow 3s linear infinite",
            }}
          />
          <path
            d="M0 300 Q300 350 500 250 T800 300"
            stroke="#22C55E"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8 10"
            style={{
              animation: "cableGlow 2.5s linear infinite 0.5s",
            }}
          />
          <path
            d="M0 450 Q150 400 400 450 T800 420"
            stroke="#EC4899"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="10 12"
            style={{
              animation: "cableGlow 4s linear infinite 1s",
            }}
          />
        </svg>
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 pt-6 md:pt-14 pb-10 md:pb-20 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-10 items-center">
        <div className="flex flex-col gap-4 md:gap-5">
          <div className="inline-flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-full bg-[#1E1B4B] text-white text-[11px] sm:text-[12px] md:text-[13px] font-extrabold tracking-wide w-fit">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" /> {tr("badge_avail")}
          </div>
          <h1
            className="font-black leading-[0.9] tracking-[-0.03em] text-[44px] sm:text-[52px] md:text-[72px] bg-gradient-to-br from-[#7C3AED] via-[#A855F7] to-[#EC4899] bg-clip-text text-transparent"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("hero_headline")}
          </h1>
          <p className="text-[16px] sm:text-[18px] md:text-[20px] leading-[1.5] font-semibold text-[#1E1B4B]/75 max-w-[560px]">
            {tr("hero_sub")}
          </p>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 pt-1 md:pt-2">
            <a
              href="#coverage"
              className="h-[52px] md:h-[54px] px-4 sm:px-8 rounded-full bg-[#1E1B4B] text-white font-black text-[14px] md:text-[15px] flex items-center justify-center hover:bg-black transition-colors shadow-[0_10px_30px_rgba(30,27,75,0.25)]"
            >
              {tr("hero_check")}
            </a>
            <a
              href="#packages"
              className="h-[52px] md:h-[54px] px-4 sm:px-8 rounded-full bg-white border-2 border-[#1E1B4B] text-[#1E1B4B] font-black text-[14px] md:text-[15px] flex items-center justify-center hover:bg-[#1E1B4B] hover:text-white transition-colors"
            >
              {tr("hero_view")}
            </a>
          </div>
          <dl className="mt-1 grid grid-cols-3 rounded-[20px] bg-white/70 border border-[#1E1B4B]/10 backdrop-blur-sm divide-x divide-[#1E1B4B]/10 max-w-[520px]">
            {[
              { v: "1000", u: "Mbps", l: tr("hero_stat_speed") },
              { v: "24/7", l: tr("hero_stat_support") },
              { v: "300+", l: tr("hero_stat_tv") },
            ].map((s) => (
              <div key={s.l} className="px-2 sm:px-4 py-3 text-center">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-black text-[18px] sm:text-[22px] leading-none text-[#1E1B4B]">
                  {bnN(s.v)}
                  {s.u && (
                    <span className="ml-0.5 text-[11px] sm:text-[12px] text-[#7C3AED]">{s.u}</span>
                  )}
                </dd>
                <dd
                  aria-hidden="true"
                  className="mt-1.5 text-[11px] sm:text-[12px] font-bold leading-tight text-[#1E1B4B]/65"
                >
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F59E0B] rounded-[36px] blur-[22px] opacity-25" />
          <div className="relative rounded-[28px] md:rounded-[32px] overflow-hidden border border-white/20 shadow-[0_30px_80px_rgba(30,27,75,0.35)] h-[230px] sm:h-[320px] md:h-[440px] flex items-center justify-center bg-[#08081A]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A23] via-[#1E1B4B] to-[#2D1B69]" />
            <div
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 20%, rgba(124,58,237,0.4) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(236,72,153,0.3) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(34,197,94,0.15) 0%, transparent 60%)",
              }}
            />
            <div className="absolute inset-0">
              {Array.from({
                length: 40,
              }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-[2px] h-[2px] bg-white rounded-full"
                  style={{
                    left: `${(i * 37) % 100}%`,
                    top: `${(i * 61) % 100}%`,
                    opacity: 0.3 + rand(i * 11 + 101) * 0.7,
                    animation: `twinkle ${2 + rand(i * 11 + 102) * 3}s infinite ${rand(i * 11 + 103) * 2}s`,
                  }}
                />
              ))}
            </div>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 440"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="cg1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="cg2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity="0" />
                  <stop offset="50%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M-20 80 Q100 60 200 100 T420 70"
                stroke="url(#cg1)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.9"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0 200;200 0;0 200"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </path>
              <path
                d="M-20 360 Q120 320 220 360 T420 340"
                stroke="url(#cg2)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                opacity="0.8"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0 200;200 0;0 200"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              </path>
              <path
                d="M-20 200 Q200 180 400 220"
                stroke="#EC4899"
                strokeWidth="1.5"
                fill="none"
                opacity="0.5"
                strokeDasharray="6 8"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="100"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </path>
              <circle cx="200" cy="100" r="4" fill="#7C3AED" opacity="0.9">
                <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="220" cy="360" r="3" fill="#22C55E" opacity="0.9">
                <animate attributeName="r" values="2;5;2" dur="1.8s" repeatCount="indefinite" />
              </circle>
            </svg>
            <div className="relative z-10 flex flex-col items-center text-center gap-3 md:gap-5 p-6 md:p-8">
              <img
                src={logo}
                alt="SpaceLinkBD"
                className="w-[56px] h-[56px] md:w-[80px] md:h-[80px] rounded-[16px] md:rounded-[20px] object-cover bg-white shadow-[0_8px_30px_rgba(255,255,255,0.3)] border border-white/30"
              />
              <div className="flex flex-col items-center">
                <h2
                  className="font-black text-[34px] sm:text-[40px] md:text-[56px] leading-[0.9] tracking-tight text-white"
                  style={{
                    fontWeight: 900,
                    textShadow: "0 0 30px rgba(124,58,237,0.6)",
                  }}
                >
                  SpaceLinkBD
                </h2>
                <p className="mt-2 md:mt-3 font-extrabold tracking-[0.22em] text-[11px] md:text-[13px] text-[#A78BFA]">
                  {tr("footer_tag")}
                </p>
                <div className="mt-4 md:mt-6 flex items-center gap-2">
                  <span className="w-8 h-[2px] bg-gradient-to-r from-transparent to-[#7C3AED]" />
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shadow-[0_0_10px_#22C55E]" />
                  <span className="w-8 h-[2px] bg-gradient-to-l from-transparent to-[#EC4899]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
