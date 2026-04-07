import { useEffect } from "react";

const BASE_TITLE = "MyVillage — Portal Informasi Desa Digital";

/**
 * useSEO — Sets page-level <title> and <meta name="description"> dynamically.
 *
 * @param {string} title       - Page-specific title (will be appended to site name)
 * @param {string} description - Page meta description (max ~160 chars recommended)
 */
export function useSEO(title, description) {
  useEffect(() => {
    // Set page title
    const prevTitle = document.title;
    document.title = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;

    // Set meta description
    let metaDesc = document.querySelector("meta[name='description']");
    const prevContent = metaDesc?.getAttribute("content") ?? "";

    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    if (description) {
      metaDesc.setAttribute("content", description);
    }

    // Set Open Graph title & description dynamically
    const ogTitle = document.querySelector("meta[property='og:title']");
    const ogDesc  = document.querySelector("meta[property='og:description']");
    const prevOgTitle   = ogTitle?.getAttribute("content") ?? "";
    const prevOgDesc    = ogDesc?.getAttribute("content") ?? "";

    if (ogTitle && title)       ogTitle.setAttribute("content", `${title} | ${BASE_TITLE}`);
    if (ogDesc  && description) ogDesc.setAttribute("content", description);

    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute("content", prevContent);
      if (ogTitle)  ogTitle.setAttribute("content", prevOgTitle);
      if (ogDesc)   ogDesc.setAttribute("content", prevOgDesc);
    };
  }, [title, description]);
}
