import { useEffect, useState } from "react";

/** Types `text` out one character at a time (once), returning the visible part. */
export function useTypewriter(text, intervalMs = 120) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let count = 0;
    const timer = setInterval(() => {
      if (count <= text.length) {
        setTyped(text.slice(0, count));
        count++;
      } else {
        clearInterval(timer);
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [text, intervalMs]);

  return typed;
}
