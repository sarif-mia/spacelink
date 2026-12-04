import { useLanguage } from "../i18n/LanguageContext";

export default function WhyUs() {
  const { tr } = useLanguage();
  return (
    <section
      id="why"
      className="relative bg-gradient-to-br from-[#1E1B4B] via-[#23155E] to-[#3B1F8B] text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
            animation: "dotGridMove 20s linear infinite",
          }}
        />
        {Array.from({
          length: 18,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/40"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animation: `float ${4 + (i % 4)}s ease-in-out infinite ${i * 0.2}s`,
            }}
          />
        ))}
        <svg
          className="absolute top-[10%] left-0 w-full h-[90px] opacity-[0.15]"
          viewBox="0 0 1000 100"
        >
          <path
            d="M0 50 Q50 10 100 50 T200 50 T300 20 T400 50 T500 50 T600 10 T700 50 T800 50 T900 20 T1000 50"
            stroke="#4ADE80"
            strokeWidth="2"
            fill="none"
            strokeDasharray="1200"
            style={{
              animation: "pingWave 3s linear infinite",
            }}
          />
        </svg>
        <div
          className="absolute top-[25%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FDE047] to-transparent"
          style={{
            animation:
              "lightningMove 2.5s ease-in-out infinite, lightningFlash 2.5s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-[55%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#A78BFA] to-transparent"
          style={{
            animation:
              "lightningMove 3s ease-in-out infinite 0.8s, lightningFlash 3s ease-in-out infinite 0.8s",
          }}
        />
        <div className="absolute -top-20 left-1/4 w-[600px] h-[600px] bg-[#7C3AED]/25 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-[#EC4899]/15 rounded-full blur-[90px]" />
        <div
          className="absolute top-[20%] right-[18%] w-[220px] h-[220px] rounded-full border border-white/10"
          style={{
            animation: "orbitSpin 24s linear infinite",
          }}
        />
        <div
          className="absolute bottom-[15%] left-[12%] w-[180px] h-[180px] rounded-full border border-white/5"
          style={{
            animation: "orbitSpinRev 18s linear infinite",
          }}
        />
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2
            className="font-black text-[36px] md:text-[54px] leading-[0.95] tracking-tight"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("why_title")}
          </h2>
          <p className="max-w-[420px] text-[15px] md:text-[16px] leading-[1.5] font-semibold text-white/70">
            {tr("why_sub")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-cyan-400 to-teal-300 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20 blur-[12px] bg-cyan-300" />
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="w-[36px] h-[36px] rounded-full border-2 border-white/40 relative">
                  <div
                    className="absolute top-1/2 left-1/2 w-[12px] h-[2px] bg-white origin-left"
                    style={{
                      animation: "clockRotateMin 3s linear infinite",
                      transformOrigin: "0 50%",
                    }}
                  />
                  <div
                    className="absolute top-1/2 left-1/2 w-[8px] h-[2px] bg-cyan-300 origin-left"
                    style={{
                      animation: "clockRotate 12s linear infinite",
                      transformOrigin: "0 50%",
                    }}
                  />
                  <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_1_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_1_d")}
              </p>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-lime-300 to-emerald-400 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative">
                <svg width="36" height="20" viewBox="0 0 36 20" className="overflow-visible">
                  <path
                    d="M0 10 Q6 2 12 10 T24 10 T36 4"
                    stroke="#4ADE80"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="3"
                    fill="#4ADE80"
                    style={{
                      animation: "pingDot 1s ease-in-out infinite",
                    }}
                  />
                  <circle cx="24" cy="10" r="2" fill="#4ADE80" opacity="0.6" />
                </svg>
                <div className="absolute -right-1 -top-1 w-2 h-2 rounded-full bg-[#4ADE80] animate-ping" />
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_2_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_2_d")}
              </p>
              <div className="mt-auto flex gap-1">
                {[20, 40, 70, 45, 90, 60].map((item, i) => (
                  <div
                    key={i}
                    className="w-1.5 rounded-full bg-[#4ADE80]/60"
                    style={{
                      height: `${item}%`,
                      animation: `signalBar ${0.8 + i * 0.2}s ease-in-out infinite alternate`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-violet-400 to-fuchsia-400 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative">
                <span className="text-[26px] relative z-10">⚡</span>
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/40 to-transparent -skew-x-12"
                  style={{
                    animation: "lightningMove 1.2s ease-in-out infinite",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-[16px]"
                  style={{
                    animation: "lightningFlash 1.2s ease-in-out infinite",
                    background: "radial-gradient(circle, rgba(253,224,71,0.5) 0%, transparent 70%)",
                  }}
                />
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_3_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_3_d")}
              </p>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                  style={{
                    animation: "cacheFill 2s ease-in-out infinite",
                  }}
                />
              </div>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-orange-300 to-pink-400 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative">
                <div
                  className="w-10 h-10 rounded-full bg-pink-500/30 flex items-center justify-center relative"
                  style={{
                    animation: "playPulse 1.8s ease-in-out infinite",
                  }}
                >
                  <span className="text-white text-[16px] ml-[2px]">▶</span>
                  <div
                    className="absolute inset-0 rounded-full border border-pink-400/40"
                    style={{
                      animation: "playWave 1.8s ease-out infinite",
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-full border border-pink-400/20"
                    style={{
                      animation: "playWave 1.8s ease-out infinite 0.5s",
                    }}
                  />
                </div>
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_4_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_4_d")}
              </p>
              <div className="flex gap-1">
                {Array.from({
                  length: 5,
                }).map((_, i) => (
                  <div key={i} className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-pink-400"
                      style={{
                        width: `${60 + i * 8}%`,
                        animation: `cacheFill 1.5s ease-in-out infinite ${i * 0.2}s`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-cyan-300 to-blue-400 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative overflow-hidden">
                <div
                  className="flex items-center gap-1"
                  style={{
                    animation: "runMove 2s ease-in-out infinite",
                  }}
                >
                  <span className="text-[20px]">🏃</span>
                  <div
                    className="px-1.5 py-0.5 rounded-full bg-white text-[8px] font-black text-black"
                    style={{
                      animation: "timerTick 1s ease-in-out infinite",
                    }}
                  >
                    {tr("ten_min")}
                  </div>
                </div>
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_5_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_5_d")}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-white/50">
                <div className="w-6 h-[2px] bg-white/30 relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cyan-300"
                    style={{
                      animation: "fiberDash 1s linear infinite",
                    }}
                  />
                </div>
                {tr("en_route")}
              </div>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-indigo-300 to-violet-400 group">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative">
                <div
                  className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-violet-400"
                  style={{
                    animation: "morphBlob 4s ease-in-out infinite",
                    boxShadow: "0 0 20px rgba(129,140,248,0.6)",
                  }}
                />
                <span className="absolute text-[10px] font-black">v6</span>
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_6_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_6_d")}
              </p>
              <div className="flex gap-1.5">
                {Array.from({
                  length: 3,
                }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-indigo-400"
                    style={{
                      animation: `meshPulse 1.5s ease-in-out infinite ${i * 0.3}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-amber-300 to-orange-400 group md:col-span-3 lg:col-span-1">
            <div className="rounded-[27px] bg-white/[0.06] backdrop-blur-xl border border-white/10 p-6 md:p-7 h-full flex flex-col gap-4 relative overflow-hidden">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-white/10 flex items-center justify-center relative">
                <div className="flex flex-col gap-1">
                  {Array.from({
                    length: 3,
                  }).map((_, i) => (
                    <div key={i} className="flex gap-1">
                      {Array.from({
                        length: 3,
                      }).map((_, j) => (
                        <div
                          key={j}
                          className="w-1.5 h-1.5 rounded-full bg-amber-300"
                          style={{
                            animation: `rackBlink ${1.2 + j * 0.3}s ease-in-out infinite ${i * 0.4}s`,
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <span className="absolute right-2 bottom-1 text-[16px]">📡</span>
              </div>
              <h3 className="font-extrabold text-[20px] leading-tight">{tr("why_7_t")}</h3>
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                {tr("why_7_d")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
