import { useState } from "react";
import { email, waNumber } from "../data/contact";
import { useLanguage } from "../i18n/LanguageContext";
import { usePackages } from "../data/packages";

const EMPTY_FORM = {
  name: "",
  address: "",
  phone: "",
  area: "",
  pkg: "",
  msg: "",
};

export default function Coverage() {
  const { tr, bnN } = useLanguage();
  const packages = usePackages();
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window._waText = `Hello SpaceLinkBD%0AName: ${form.name}%0AAddress: ${form.address}%0APhone: ${form.phone}%0AArea: ${form.area}%0APackage: ${form.pkg}%0AMessage: ${form.msg}`;
  };
  const openWhatsApp = () => {
    const text = window._waText || "Hello SpaceLinkBD I need connection";
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(decodeURIComponent(text))}`,
      "_blank",
    );
  };
  const openEmail = () => {
    const subject = `Connection Request - ${form.area} - ${form.name}`;
    const body = `Name: ${form.name}
Address: ${form.address}
Phone: ${form.phone}
Area: ${form.area}
Package: ${form.pkg}
Message: ${form.msg}`;
    window.open(
      `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank",
    );
  };
  return (
    <section id="coverage" className="bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-[120px] flex items-end justify-center gap-[2px] opacity-[0.06]">
          {Array.from({
            length: 30,
          }).map((_, i) => (
            <div
              key={i}
              className="w-[14px] bg-[#1E1B4B]"
              style={{
                height: `${30 + Math.random() * 70}%`,
              }}
            >
              <div className="w-full h-full flex flex-col gap-[2px] p-[2px]">
                {Array.from({
                  length: 4,
                }).map((_, j) => (
                  <div
                    key={j}
                    className="w-[3px] h-[3px] bg-yellow-300"
                    style={{
                      animation: `skylineWindow ${1.5 + Math.random() * 2}s ease-in-out infinite ${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute top-[10%] right-[12%] w-[260px] h-[260px]">
          <div
            className="absolute inset-0 rounded-full border border-[#7C3AED]/20"
            style={{
              animation: "radar 3s ease-out infinite",
            }}
          />
          <div
            className="absolute inset-0 rounded-full border border-[#7C3AED]/15"
            style={{
              animation: "radar 3s ease-out infinite 1s",
            }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(124,58,237,0.15) 60deg, transparent 60deg)",
              animation: "radarSweep 3s linear infinite",
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#7C3AED] shadow-[0_0_12px_#7C3AED]" />
        </div>
        <div
          className="absolute top-[40%] left-[20%] w-2 h-2 rounded-full bg-[#22C55E] blur-[1px]"
          style={{
            animation: "float 4s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-[30%] right-[30%] w-3 h-3 rounded-full bg-[#EC4899]/30 blur-[2px]"
          style={{
            animation: "float2 5s ease-in-out infinite",
          }}
        />
        {Array.from({
          length: 8,
        }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#FDE68A]/40 blur-[2px]"
            style={{
              left: `${10 + i * 11}%`,
              top: `${20 + i * 8}%`,
              animation: `twinkle ${2 + i * 0.3}s infinite ${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2
              className="font-black text-[36px] md:text-[54px] tracking-tight"
              style={{
                fontWeight: 900,
              }}
            >
              {tr("cov_title")}
            </h2>
            <p className="mt-2 text-[16px] font-semibold text-[#1E1B4B]/60">{tr("cov_sub")}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-full bg-[#1E1B4B] text-white font-black text-[12px] inline-flex items-center gap-1.5 relative overflow-hidden">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span
                  className="absolute inset-0 rounded-full border border-[#22C55E]/30"
                  style={{
                    animation: "ripplePulse 2s ease-out infinite",
                  }}
                />
                {tr("area_dhanmondi")}
              </span>
              <span className="px-4 py-2 rounded-full bg-[#7C3AED] text-white font-black text-[12px] inline-flex items-center gap-1.5 relative">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
                <span
                  className="absolute inset-0 rounded-full border border-[#F59E0B]/30"
                  style={{
                    animation: "ripplePulse 2s ease-out infinite 0.6s",
                  }}
                />
                {tr("area_mohammadpur")}
              </span>
              <span className="px-4 py-2 rounded-full bg-white border border-black/10 font-bold text-[12px] text-black/50">
                {tr("cov_only2")}
              </span>
            </div>
            <div className="mt-8 rounded-[28px] overflow-hidden border border-black/10 shadow-[0_16px_50px_rgba(0,0,0,0.08)] relative">
              <div className="bg-[#1E1B4B] text-white px-6 py-4 flex items-center justify-between relative overflow-hidden">
                <span className="font-black text-[14px] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />{" "}
                  {tr("cov_map_h")}
                </span>
                <span className="text-[12px] opacity-70">{tr("addr_short")}</span>
                <svg
                  className="absolute right-0 top-0 w-[200px] h-full opacity-30"
                  viewBox="0 0 200 50"
                >
                  <path
                    d="M0 25 Q50 5 100 25 T200 25"
                    stroke="#22C55E"
                    strokeWidth="1"
                    fill="none"
                    strokeDasharray="6 4"
                    style={{
                      animation: "fiberDash 2s linear infinite",
                    }}
                  />
                </svg>
              </div>
              <div className="relative">
                <iframe
                  title="SpaceLinkBD Location"
                  className="w-full h-[320px] md:h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=104/A/12%20Babri%20Masjid%20Road%20Pulpar%20Mohammadpur%20Dhaka%201207&t=&z=15&ie=UTF8&iwloc=&output=embed"
                />
                <div className="absolute top-1/2 left-[35%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div
                    className="w-6 h-6 rounded-full bg-[#1E1B4B] border-2 border-white shadow flex items-center justify-center text-[10px] text-white"
                    style={{
                      animation: "pinBounce 1.8s ease-in-out infinite",
                    }}
                  >
                    📍
                  </div>
                  <div
                    className="absolute inset-0 rounded-full bg-[#1E1B4B]/30"
                    style={{
                      animation: "ripplePulse 1.8s ease-out infinite",
                    }}
                  />
                </div>
                <div className="absolute top-[40%] right-[30%] pointer-events-none">
                  <div
                    className="w-6 h-6 rounded-full bg-[#7C3AED] border-2 border-white shadow flex items-center justify-center text-[10px] text-white"
                    style={{
                      animation: "pinBounce 1.8s ease-in-out infinite 0.4s",
                    }}
                  >
                    📍
                  </div>
                  <div
                    className="absolute inset-0 rounded-full bg-[#7C3AED]/30"
                    style={{
                      animation: "ripplePulse 1.8s ease-out infinite 0.4s",
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-2 rounded-full text-[11px] font-black shadow flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                {tr("cov_live")}
              </div>
            </div>
          </div>
          <div className="rounded-[28px] bg-[#FFFEFB] border border-black/10 p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[200px] h-[200px] bg-[#7C3AED]/10 rounded-full blur-[30px]" />
            <h3 className="font-black text-[22px] md:text-[26px] tracking-tight relative">
              {tr("cov_form_h")}
            </h3>
            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 relative">
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder={tr("cov_name")}
                required={!0}
                className="h-[48px] px-4 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
              />
              <input
                value={form.address}
                onChange={(e) =>
                  setForm({
                    ...form,
                    address: e.target.value,
                  })
                }
                placeholder={tr("cov_addr")}
                required={!0}
                className="h-[48px] px-4 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none focus:border-[#7C3AED]"
              />
              <input
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value,
                  })
                }
                placeholder={tr("cov_phone")}
                required={!0}
                className="h-[48px] px-4 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none focus:border-[#7C3AED]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={form.area}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      area: e.target.value,
                    })
                  }
                  required={!0}
                  className="h-[48px] min-w-0 px-4 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none"
                >
                  <option value="">{tr("cov_area_ph")}</option>
                  <option value="Dhanmondi">{tr("area_dhanmondi")}</option>
                  <option value="Mohammadpur">{tr("area_mohammadpur")}</option>
                </select>
                <select
                  value={form.pkg}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      pkg: e.target.value,
                    })
                  }
                  className="h-[48px] min-w-0 px-4 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none"
                >
                  <option value="">{tr("cov_pkg")}</option>
                  {packages.map((item) => (
                    <option key={item.name} value={item.name}>
                      {tr("pl_" + item.name)}
                      {" - "}
                      {bnN(item.speed)}
                      {" Mbps"}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                value={form.msg}
                onChange={(e) =>
                  setForm({
                    ...form,
                    msg: e.target.value,
                  })
                }
                placeholder={tr("cov_msg")}
                rows={3}
                className="px-4 py-3 rounded-[14px] border border-black/10 bg-white font-semibold text-[14px] outline-none focus:border-[#7C3AED] resize-none"
              />
              <button
                type="submit"
                className="h-[52px] rounded-full bg-[#1E1B4B] text-white font-black text-[14px] hover:bg-black transition-colors shadow-[0_10px_30px_rgba(30,27,75,0.2)]"
              >
                {tr("cov_submit")}
              </button>
            </form>
            {submitted && (
              <div className="mt-6 rounded-[20px] bg-[#F5F3FF] border border-[#7C3AED]/20 p-5">
                <p className="font-bold text-[14px] text-[#1E1B4B]">{tr("cov_success")}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={openWhatsApp}
                    className="h-[44px] px-6 rounded-full bg-[#25D366] text-white font-black text-[13px] shadow-[0_8px_20px_rgba(37,211,102,0.3)]"
                  >
                    {tr("cov_wa")}
                  </button>
                  <button
                    onClick={openEmail}
                    className="h-[44px] px-6 rounded-full bg-white border border-black/10 font-black text-[13px]"
                  >
                    {tr("cov_email")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
