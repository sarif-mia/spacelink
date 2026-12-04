import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";

const STORAGE_KEY = "sl_lang";
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

const LanguageContext = createContext(null);

function readStoredLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang);

  // Keep <html lang> and the .lang-bn typography class in sync, and remember the choice.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.toggle("lang-bn", lang === "bn");
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  /** Translate a key; falls back to the key itself. */
  const tr = useCallback((key) => translations[lang][key] || key, [lang]);

  /** Render Latin digits as Bangla digits when the Bangla UI is active. */
  const bnN = useCallback(
    (value) => (lang === "bn" ? String(value).replace(/[0-9]/g, (d) => BN_DIGITS[d]) : value),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, tr, bnN }), [lang, tr, bnN]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
