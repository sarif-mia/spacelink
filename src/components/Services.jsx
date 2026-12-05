import { useLanguage } from "../i18n/LanguageContext";

export default function Services() {
  const { tr } = useLanguage();
  return (
    <section id="services" className="relative bg-[#F8FAFC] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.12]"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <g>
            <circle
              cx="100"
              cy="100"
              r="4"
              fill="#7C3AED"
              style={{
                animation: "meshPulse 2s ease-in-out infinite",
              }}
            />
            <circle
              cx="300"
              cy="150"
              r="4"
              fill="#22C55E"
              style={{
                animation: "meshPulse 2s ease-in-out infinite 0.3s",
              }}
            />
            <circle
              cx="500"
              cy="100"
              r="4"
              fill="#EC4899"
              style={{
                animation: "meshPulse 2s ease-in-out infinite 0.6s",
              }}
            />
            <circle
              cx="200"
              cy="300"
              r="4"
              fill="#F59E0B"
              style={{
                animation: "meshPulse 2s ease-in-out infinite 0.9s",
              }}
            />
            <circle
              cx="600"
              cy="350"
              r="4"
              fill="#7C3AED"
              style={{
                animation: "meshPulse 2s ease-in-out infinite 1.2s",
              }}
            />
            <line
              x1="100"
              y1="100"
              x2="300"
              y2="150"
              stroke="#7C3AED"
              strokeWidth="1"
              strokeDasharray="4 4"
              style={{
                animation: "meshLine 2s ease-in-out infinite",
              }}
            />
            <line
              x1="300"
              y1="150"
              x2="500"
              y2="100"
              stroke="#22C55E"
              strokeWidth="1"
              style={{
                animation: "meshLine 2s ease-in-out infinite 0.3s",
              }}
            />
            <line
              x1="200"
              y1="300"
              x2="600"
              y2="350"
              stroke="#EC4899"
              strokeWidth="1"
              strokeDasharray="4 4"
              style={{
                animation: "meshLine 2s ease-in-out infinite 0.6s",
              }}
            />
            <line
              x1="100"
              y1="100"
              x2="200"
              y2="300"
              stroke="#F59E0B"
              strokeWidth="1"
              style={{
                animation: "meshLine 2s ease-in-out infinite 0.9s",
              }}
            />
            <circle
              r="3"
              fill="white"
              style={{
                filter: "drop-shadow(0 0 4px #7C3AED)",
              }}
            >
              <animateMotion dur="4s" repeatCount="indefinite" path="M100 100 Q200 125 300 150" />
            </circle>
            <circle r="2.5" fill="white">
              <animateMotion dur="3.5s" repeatCount="indefinite" path="M200 300 Q400 325 600 350" />
            </circle>
          </g>
        </svg>
        <div
          className="absolute top-[20%] left-[5%] w-[80px] h-[80px] rounded-full bg-[#7C3AED]/10 blur-[10px]"
          style={{
            animation: "float 5s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-[20%] right-[5%] w-[100px] h-[100px] rounded-full bg-[#22C55E]/10 blur-[12px]"
          style={{
            animation: "float2 6s ease-in-out infinite",
          }}
        />
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2
            className="font-black text-[36px] md:text-[54px] tracking-tight"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("serv_title")}
          </h2>
          <p className="max-w-[420px] text-[15px] font-semibold text-[#1E1B4B]/75">
            {tr("serv_sub")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              t: tr("serv_1_t"),
              d: tr("serv_1_d"),
              icon: "\uD83C\uDFE0",
              c: "#DBEAFE",
              anim: "wifiExpand",
              extra: "home",
            },
            {
              t: tr("serv_2_t"),
              d: tr("serv_2_d"),
              icon: "\uD83C\uDFE2",
              c: "#FEF3C7",
              anim: "signalBar",
              extra: "corp",
            },
            {
              t: tr("serv_3_t"),
              d: tr("serv_3_d"),
              icon: "\uD83D\uDD0C",
              c: "#DCFCE7",
              anim: "fiberLight",
              extra: "fiber",
            },
            {
              t: tr("serv_4_t"),
              d: tr("serv_4_d"),
              icon: "\uD83D\uDCF6",
              c: "#E0E7FF",
              anim: "wifiExpand",
              extra: "router",
            },
            {
              t: tr("serv_5_t"),
              d: tr("serv_5_d"),
              icon: "\uD83C\uDFA7",
              c: "#FCE7F3",
              anim: "soundWave",
              extra: "headset",
            },
            {
              t: tr("serv_6_t"),
              d: tr("serv_6_d"),
              icon: "\uD83D\uDCCA",
              c: "#FFEDD5",
              anim: "graphMove",
              extra: "dash",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group rounded-[28px] bg-white border border-black/10 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-full h-[3px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, ${item.c}, #7C3AED)`,
                }}
              />
              <div
                className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center text-[22px] group-hover:scale-110 transition-transform relative overflow-hidden"
                style={{
                  background: item.c,
                }}
              >
                <span className="relative z-10">{item.icon}</span>
                {item.extra === "home" && (
                  <div
                    className="absolute inset-0 rounded-[16px] border border-[#7C3AED]/30"
                    style={{
                      animation: "wifiExpand 2s ease-out infinite",
                    }}
                  />
                )}
                {item.extra === "corp" && (
                  <div className="absolute bottom-1 left-1 right-1 flex gap-[2px] items-end h-3">
                    {[40, 70, 100, 60].map((sub, j) => (
                      <div
                        key={j}
                        className="flex-1 bg-[#F59E0B]/70 rounded-[2px]"
                        style={{
                          height: `${sub}%`,
                          animation: `signalBar 1s ease-in-out infinite alternate ${j * 0.2}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
                {item.extra === "fiber" && (
                  <div
                    className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#22C55E] to-transparent"
                    style={{
                      animation: "fiberDash 1.5s linear infinite",
                    }}
                  />
                )}
                {item.extra === "router" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-8 h-8 rounded-full border border-[#3B82F6]/30"
                      style={{
                        animation: "wifiExpand 2s ease-out infinite",
                      }}
                    />
                    <div
                      className="absolute w-12 h-12 rounded-full border border-[#3B82F6]/20"
                      style={{
                        animation: "wifiExpand 2s ease-out infinite 0.5s",
                      }}
                    />
                  </div>
                )}
                {item.extra === "headset" && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-[2px]">
                    {[1, 2, 3].map((sub) => (
                      <div
                        key={sub}
                        className="w-[2px] h-3 bg-[#EC4899]/60 rounded-full"
                        style={{
                          animation: `soundWave 0.8s ease-in-out infinite ${sub * 0.15}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
                {item.extra === "dash" && (
                  <div className="absolute bottom-0 left-0 right-0 h-[14px] opacity-40">
                    <svg viewBox="0 0 40 14" className="w-full h-full">
                      <path
                        d="M0 10 Q10 2 20 10 T40 6"
                        stroke="#7C3AED"
                        strokeWidth="1.2"
                        fill="none"
                        style={{
                          animation: "graphMove 2s linear infinite",
                        }}
                      />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="mt-5 font-extrabold text-[18px]">{item.t}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] font-semibold text-black/60">{item.d}</p>
              <div className="mt-4 flex items-center gap-2 text-[11px] font-black text-black/60">
                <span className="w-6 h-[2px] bg-current opacity-30 group-hover:w-12 transition-all relative overflow-hidden">
                  <span
                    className="absolute inset-0 bg-[#7C3AED]"
                    style={{
                      animation: "fiberDash 1.2s linear infinite",
                    }}
                  />
                </span>
                {tr("fiber_link")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
