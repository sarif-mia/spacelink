import { useLanguage } from "../i18n/LanguageContext";
import { mapUrl } from "../data/contact";

export default function MediaPortal() {
  const { tr } = useLanguage();
  return (
    <section id="media" className="relative bg-[#F5F3FF] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[14px] opacity-20 overflow-hidden flex">
          <div className="flex gap-4 marquee-track">
            {Array.from({
              length: 20,
            }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 shrink-0">
                <div className="w-6 h-3 rounded-[2px] bg-black" />
                <div className="w-3 h-3 rounded-full bg-black/20" />
              </div>
            ))}
            {Array.from({
              length: 20,
            }).map((_, i) => (
              <div key={`d-${i}`} className="flex items-center gap-4 shrink-0">
                <div className="w-6 h-3 rounded-[2px] bg-black" />
                <div className="w-3 h-3 rounded-full bg-black/20" />
              </div>
            ))}
          </div>
        </div>
        <div
          className="absolute top-10 left-10 text-[50px] opacity-10"
          style={{
            animation: "float 6s ease-in-out infinite",
          }}
        >
          🎬
        </div>
        <div
          className="absolute top-[20%] right-[15%] text-[40px] opacity-10"
          style={{
            animation: "float2 5s ease-in-out infinite",
          }}
        >
          🎵
        </div>
        <div
          className="absolute bottom-[30%] left-[20%] text-[45px] opacity-10"
          style={{
            animation: "float 7s ease-in-out infinite 1s",
          }}
        >
          💿
        </div>
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h2
                  className="font-black text-[36px] md:text-[54px] tracking-tight"
                  style={{
                    fontWeight: 900,
                  }}
                >
                  {tr("media_title")}
                </h2>
                <div className="group relative">
                  <div
                    className="relative w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-[18px] bg-gradient-to-br from-[#7C3AED] via-[#A855F7] to-[#EC4899] shadow-[0_12px_24px_rgba(124,58,237,0.35)] flex items-center justify-center cursor-pointer"
                    style={{
                      animation:
                        "popBounce 0.9s cubic-bezier(0.34,1.56,0.64,1) forwards, stickerWiggle 3s ease-in-out infinite 1s",
                    }}
                  >
                    <span className="text-white text-[24px] md:text-[28px] font-black">▶</span>
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white shadow animate-pulse" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#FBBF24] animate-ping" />
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-3 py-1.5 rounded-full bg-[#1E1B4B] text-white text-[11px] font-black whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none translate-y-1 group-hover:translate-y-0 shadow-lg">
                    {tr("media_tip")}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[16px] font-semibold text-[#1E1B4B]/75">{tr("media_sub")}</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1B4B] text-white text-[12px] font-black">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            {tr("media_chip")}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[180px]">
          <div className="md:col-span-2 md:row-span-2 rounded-[32px] bg-gradient-to-br from-[#1E1B4B] via-[#3B1F8B] to-[#7C3AED] p-[1px] group">
            <div className="h-full rounded-[31px] bg-gradient-to-br from-[#1E1B4B] to-[#3B1F8B] p-8 md:p-10 flex flex-col justify-between text-white relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-[360px] h-[360px] bg-white/10 rounded-full blur-[40px] group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute left-0 top-0 bottom-0 w-[14px] bg-black/20 flex flex-col justify-around items-center py-4">
                {Array.from({
                  length: 8,
                }).map((_, i) => (
                  <div
                    key={i}
                    className="w-[8px] h-[8px] rounded-[2px] bg-white/30"
                    style={{
                      animation: `twinkle ${1.5 + i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
              <div className="ml-4">
                <div
                  className="w-14 h-14 rounded-[16px] bg-white/10 flex items-center justify-center text-2xl backdrop-blur"
                  style={{
                    animation: "popBounce 2s ease-in-out infinite",
                  }}
                >
                  💿
                </div>
                <h3
                  className="mt-6 font-black text-[28px] md:text-[36px] leading-tight"
                  style={{
                    fontWeight: 900,
                  }}
                >
                  {tr("media_featured_h")}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] font-semibold text-white/70 max-w-[420px]">
                  {tr("media_featured_p")}
                </p>
                <div className="mt-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold">
                    {"\uD83C\uDFAC " + tr("m_movies")}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold">
                    {"\uD83C\uDFAE " + tr("m_games")}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold">
                    {"\uD83D\uDCFA " + tr("m_live")}
                  </span>
                </div>
                <div className="mt-4 h-2 w-full max-w-[200px] bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#22C55E]"
                    style={{
                      animation: "cacheFill 3s ease-in-out infinite",
                    }}
                  />
                </div>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 mt-8 inline-flex h-[52px] w-fit px-8 rounded-full bg-white text-[#1E1B4B] font-black text-[14px] items-center justify-center hover:bg-[#F5F3FF] transition-colors shadow-[0_10px_30px_rgba(255,255,255,0.2)]"
              >
                {tr("media_open")}
                {" ↗"}
              </a>
            </div>
          </div>
          {[
            {
              title: tr("media_ftp"),
              icon: "\uD83D\uDCC1",
              desc: tr("media_ftp_d"),
              color: "#FEF3C7",
              anim: "folderOpen",
            },
            {
              title: tr("media_torrent"),
              icon: "\uD83E\uDDF2",
              desc: tr("media_torrent_d"),
              color: "#DBEAFE",
              anim: "magnetSpin",
            },
            {
              title: tr("media_gaming"),
              icon: "\uD83C\uDFAE",
              desc: tr("media_gaming_d"),
              color: "#DCFCE7",
              anim: "controllerVibe",
            },
            {
              title: tr("media_stream"),
              icon: "\uD83C\uDFAC",
              desc: tr("media_stream_d"),
              color: "#FCE7F3",
              anim: "streamingExpand",
            },
            {
              title: tr("media_live"),
              icon: "\uD83D\uDCFA",
              desc: tr("media_live_d"),
              color: "#E0E7FF",
              anim: "antennaSignal",
            },
            {
              title: tr("media_bdix"),
              icon: "⚡",
              desc: tr("media_bdix_d"),
              color: "#FFEDD5",
              anim: "cacheFill",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-[28px] bg-white border border-black/10 p-6 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all relative overflow-hidden group"
            >
              <div
                className="absolute -right-8 -bottom-8 w-20 h-20 rounded-full opacity-20 blur-[8px] group-hover:scale-150 transition-transform duration-500"
                style={{
                  background: item.color,
                }}
              />
              <div
                className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[22px] relative"
                style={{
                  background: item.color,
                  // Tiles 3–5 animate a child (ring / bar) instead of the tile itself.
                  animation:
                    i > 2
                      ? undefined
                      : `${item.anim} ${i === 1 ? "2s linear infinite" : i === 2 ? "0.3s ease-in-out infinite" : "2s ease-in-out infinite"}`,
                }}
              >
                {item.icon}
                {i === 3 && (
                  <div
                    className="absolute inset-0 rounded-[14px] border-2 border-pink-400/40"
                    style={{
                      animation: "streamingExpand 2s ease-out infinite",
                    }}
                  />
                )}
                {i === 4 && (
                  <div
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full border border-blue-400/50"
                    style={{
                      animation: "antennaSignal 1.8s ease-out infinite",
                    }}
                  />
                )}
              </div>
              <div className="relative">
                <h4 className="font-extrabold text-[16px]">{item.title}</h4>
                <p className="text-[12px] font-semibold text-black/60 mt-1">{item.desc}</p>
                {i === 5 && (
                  <div className="mt-2 h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#F59E0B]"
                      style={{
                        animation: "cacheFill 2.5s ease-in-out infinite",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
