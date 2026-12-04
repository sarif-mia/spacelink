import { useLanguage } from "../i18n/LanguageContext";
import { facebookUrl } from "../data/contact";

export default function Contact() {
  const { tr } = useLanguage();
  return (
    <section id="contact" className="bg-[#1E1B4B] text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(white 1.2px, transparent 1.2px)",
            backgroundSize: "28px 28px",
            animation: "dotGridMove 10s linear infinite",
          }}
        />
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-[#7C3AED]/20 rounded-full blur-[80px]" />
        {Array.from({
          length: 6,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white rounded-full"
            style={{
              left: `${15 + i * 14}%`,
              top: `${10 + i * 12}%`,
              animation: `twinkle ${2 + i * 0.3}s infinite ${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
        <div>
          <h2
            className="font-black text-[36px] md:text-[48px] tracking-tight"
            style={{
              fontWeight: 900,
            }}
          >
            {tr("loc_title")}
          </h2>
          <div className="mt-8 rounded-[28px] overflow-hidden border border-white/10 relative">
            <iframe
              title="Location"
              className="w-full h-[320px] md:h-[420px] border-0"
              loading="lazy"
              src="https://maps.google.com/maps?q=104/A/12%20Babri%20Masjid%20Road%20Pulpar%20Mohammadpur%20Dhaka%201207&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div
                className="w-8 h-8 rounded-full bg-white text-[#1E1B4B] flex items-center justify-center font-black shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                style={{
                  animation: "pinBounce 1.6s ease-in-out infinite",
                }}
              >
                📍
              </div>
              <div
                className="absolute inset-0 rounded-full bg-white/20"
                style={{
                  animation: "ripplePulse 1.6s ease-out infinite",
                }}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-[28px] bg-white/10 backdrop-blur-xl border border-white/10 p-7">
            <p className="text-[12px] font-black tracking-[0.18em] text-white/60">
              {tr("loc_addr_label")}
            </p>
            <p className="mt-3 font-bold text-[16px] leading-[1.5]">{tr("addr_full")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-white/10 text-[12px] font-bold">
                {tr("area_dhanmondi")}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-[12px] font-bold">
                {tr("area_mohammadpur")}
              </span>
            </div>
          </div>
          <a
            href="tel:+8809644840180"
            className="rounded-[28px] bg-white text-[#1E1B4B] p-7 flex items-center justify-between hover:bg-[#F5F3FF] transition-colors group"
          >
            <div>
              <p className="text-[12px] font-black tracking-[0.18em] opacity-60">
                {tr("loc_call")}
              </p>
              <p className="mt-2 font-black text-[22px] tracking-tight group-hover:scale-105 transition-transform">
                09644-840180
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#1E1B4B] text-white flex items-center justify-center group-hover:rotate-[10deg] transition-transform">
              📞
            </div>
          </a>
          <a
            href="tel:01913340478"
            className="rounded-[28px] bg-[#7C3AED] text-white p-7 flex items-center justify-between hover:bg-[#6D28D9] transition-colors group"
          >
            <div>
              <p className="text-[12px] font-black tracking-[0.18em] opacity-80">
                {tr("loc_call")}
              </p>
              <p className="mt-2 font-black text-[22px] tracking-tight group-hover:scale-105 transition-transform">
                01913-340478
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-[-10deg] transition-transform">
              📞
            </div>
          </a>
          <a
            href="https://wa.me/8801910408121"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[28px] bg-[#25D366] text-white p-7 flex items-center justify-between hover:bg-[#128C7E] transition-colors group"
          >
            <div>
              <p className="text-[12px] font-black tracking-[0.18em] opacity-80">{tr("loc_wa")}</p>
              <p className="mt-2 font-black text-[22px] tracking-tight">01910408121</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
              💬
            </div>
          </a>
          <div className="rounded-[28px] bg-white/5 border border-white/10 p-7">
            <p className="text-[12px] font-black tracking-[0.18em] text-white/60">
              {tr("loc_email")}
            </p>
            <p className="mt-2 font-bold text-[15px] break-all">spacelinkbd.net@gmail.com</p>
            <div className="mt-4 flex gap-2">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 font-bold text-[12px] hover:bg-white/20 transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://share.google/3WOd14o34dOYtFF0a"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 font-bold text-[12px] hover:bg-white/20 transition-colors"
              >
                {tr("media_drive")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
