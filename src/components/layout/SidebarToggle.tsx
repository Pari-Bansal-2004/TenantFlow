"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

const ATTR = "data-sidebar-open";

export default function SidebarToggle() {
  const [, force] = useState(0);

  useEffect(() => {
    const onChange = () => force((n) => n + 1);
    const obs = new MutationObserver(onChange);
    if (typeof document !== "undefined") {
      obs.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });
    }
    return () => obs.disconnect();
  }, []);

  const open =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute(ATTR) === "true";

  const handleClick = () => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const next = html.getAttribute(ATTR) !== "true";
    if (next) {
      html.setAttribute(ATTR, "true");
      document.body.style.overflow = "hidden";
    } else {
      html.removeAttribute(ATTR);
      document.body.style.overflow = "";
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-sidebar-drawer"
      className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 transition md:hidden cursor-pointer select-none"
    >
      <Menu size={22} strokeWidth={2} />
    </button>
  );
}
