import { useTypewriter } from "../hooks/useTypewriter";
import { useLanguage } from "../i18n/LanguageContext";
import qrBkash from "../assets/qr-bkash.png";
import qrNagad from "../assets/qr-nagad.png";
import qrRocket from "../assets/qr-rocket.png";
import { rand } from "../lib/random";
import { paymentNumber } from "../data/contact";

export default function Payment() {
  const { tr } = useLanguage();
  const typedNumber = useTypewriter(paymentNumber);
  return (
    <section id="payment" className="bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({
          length: 18,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${(i * 23) % 100}%`,
              top: "-10px",
              background: ["#E2136E", "#F6921E", "#8A2BE2"][i % 3],
              animation: `confettiFall ${3.5 + rand(i * 3 + 501) * 2.5}s linear infinite ${i * 0.25}s`,
            }}
          />
        ))}
        <div
          className="absolute top-[10%] left-[10%] text-[30px] opacity-5"
          style={{
            animation: "float 4s ease-in-out infinite",
          }}
        >
          💳
        </div>
        <div
          className="absolute top-[30%] right-[12%] text-[28px] opacity-5"
          style={{
            animation: "float2 5s ease-in-out infinite",
          }}
        >
          💸
        </div>
        {Array.from({
          length: 6,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[120px] h-[1px] bg-gradient-to-r from-transparent via-[#7C3AED]/20 to-transparent"
            style={{
              top: `${15 + i * 14}%`,
              left: "-10%",
              animation: `speedLine ${3 + i * 0.5}s linear infinite ${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="text-center max-w-[640px] mx-auto mb-10">
          <h2
            className="font-black text-[36px] md:text-[54px] tracking-tight"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("pay_title")}
          </h2>
          <p className="mt-2 text-[16px] font-semibold text-black/60">{tr("pay_sub")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "bKash",
              color: "#E2136E",
              qr: qrBkash,
              light: "#FFF0F6",
            },
            {
              name: "Nagad",
              color: "#F6921E",
              ink: "#C2410C",
              qr: qrNagad,
              light: "#FFF7ED",
            },
            {
              name: "Rocket",
              color: "#8A2BE2",
              qr: qrRocket,
              light: "#F5F3FF",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-[32px] border border-black/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)] group hover:-translate-y-1 transition-transform relative"
            >
              <div
                className="h-[8px] w-full relative overflow-hidden"
                style={{
                  background: item.color,
                }}
              >
                <div
                  className="absolute inset-0 bg-white/30 w-1/2"
                  style={{
                    animation: "speedLine 1.5s linear infinite",
                  }}
                />
              </div>
              <div
                className="absolute top-3 right-3 w-2 h-2 rounded-full animate-ping"
                style={{
                  background: item.color,
                }}
              />
              <div
                className="p-6 md:p-8 flex flex-col items-center text-center gap-4 relative"
                style={{
                  background: item.light,
                }}
              >
                <div
                  className="w-[64px] h-[64px] rounded-[18px] flex items-center justify-center text-white font-black text-[18px] shadow-[0_8px_20px_rgba(0,0,0,0.15)] group-hover:scale-110 transition-transform"
                  style={{
                    background: item.ink ?? item.color,
                  }}
                >
                  {item.name[0]}
                </div>
                <h3
                  className="font-black text-[22px] tracking-tight"
                  style={{
                    color: item.ink ?? item.color,
                  }}
                >
                  {item.name}
                </h3>
                <div
                  className="w-full bg-white rounded-[20px] p-4 border border-black/10 flex flex-col items-center shadow-[0_8px_24px_rgba(0,0,0,0.04)] relative"
                  style={{
                    animation: "qrGlow 2.5s ease-in-out infinite",
                  }}
                >
                  <img
                    src={item.qr}
                    alt={`${item.name} payment QR code`}
                    loading="lazy"
                    decoding="async"
                    className="w-[180px] h-[180px] object-contain rounded-[12px]"
                  />
                  <p className="mt-4 font-black text-[11px] tracking-[0.18em] text-black/60">
                    {tr("pay_number")}
                  </p>
                  <p className="mt-1 font-black text-[20px] tracking-tight text-[#1E1B4B] min-h-[28px] flex items-center">
                    {typedNumber || paymentNumber}
                    <span
                      className="ml-1 w-[2px] h-5 bg-[#1E1B4B] inline-block"
                      style={{
                        animation: "typingBlink 0.8s infinite",
                      }}
                    />
                  </p>
                </div>
                <p className="text-[12px] font-bold leading-[1.4] text-black/60 px-2">
                  {tr("pay_ref")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
