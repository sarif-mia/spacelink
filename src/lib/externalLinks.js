// Open off-site, mailto:, tel: and sms: links in a new tab.
function markExternal(anchor) {
  const href = anchor.getAttribute("href");
  if (!href) return;
  try {
    const url = new URL(href, document.baseURI);
    const isOffsite =
      (url.protocol === "http:" || url.protocol === "https:") && url.host !== location.host;
    if (isOffsite || ["mailto:", "tel:", "sms:"].includes(url.protocol)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
  } catch {
    /* ignore malformed hrefs */
  }
}

export function installExternalLinkHandler() {
  document.addEventListener(
    "click",
    (e) => {
      const anchor = e.target?.closest?.("a[href]");
      if (anchor) markExternal(anchor);
    },
    true,
  );
}
