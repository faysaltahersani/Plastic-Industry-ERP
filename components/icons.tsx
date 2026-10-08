import type { SVGProps } from "react";

export type IconName =
  | "app-grid"
  | "arrow-right"
  | "bell"
  | "building"
  | "calendar"
  | "check"
  | "chevron-down"
  | "chevron-right"
  | "clock"
  | "close"
  | "department"
  | "document"
  | "download"
  | "factory"
  | "filter"
  | "gear"
  | "hierarchy"
  | "id-card"
  | "key"
  | "lock"
  | "mail"
  | "menu"
  | "monitor"
  | "more"
  | "people"
  | "plus"
  | "search"
  | "shield"
  | "sitemap"
  | "user-plus";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
  };

  switch (name) {
    case "app-grid":
      return <svg {...shared}><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/></svg>;
    case "arrow-right":
      return <svg {...shared}><path d="M5 12h14M14 7l5 5-5 5"/></svg>;
    case "bell":
      return <svg {...shared}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>;
    case "building":
      return <svg {...shared}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-2h4v2"/></svg>;
    case "calendar":
      return <svg {...shared}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>;
    case "check":
      return <svg {...shared}><path d="m5 12 4 4L19 6"/></svg>;
    case "chevron-down":
      return <svg {...shared}><path d="m6 9 6 6 6-6"/></svg>;
    case "chevron-right":
      return <svg {...shared}><path d="m9 18 6-6-6-6"/></svg>;
    case "clock":
      return <svg {...shared}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "close":
      return <svg {...shared}><path d="m6 6 12 12M18 6 6 18"/></svg>;
    case "department":
      return <svg {...shared}><circle cx="9" cy="7" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5.3a3 3 0 0 1 0 5.4M19 21v-2a5.9 5.9 0 0 0-2.2-4.6"/></svg>;
    case "document":
      return <svg {...shared}><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></svg>;
    case "download":
      return <svg {...shared}><path d="M12 3v12m-4-4 4 4 4-4M5 21h14"/></svg>;
    case "factory":
      return <svg {...shared}><path d="M3 21V10l6 3V9l6 4V4h3l2 17z"/><path d="M3 21h18M7 17h2m3 0h2m3 0h2"/></svg>;
    case "filter":
      return <svg {...shared}><path d="M4 5h16M7 12h10M10 19h4"/></svg>;
    case "gear":
      return <svg {...shared}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>;
    case "hierarchy":
      return <svg {...shared}><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v8M8 5h5a3 3 0 0 1 3 3v7"/></svg>;
    case "id-card":
      return <svg {...shared}><rect x="4" y="2.5" width="16" height="19" rx="2"/><circle cx="12" cy="9" r="2.5"/><path d="M8 16c.8-1.7 2.1-2.5 4-2.5s3.2.8 4 2.5M9 19h6"/></svg>;
    case "key":
      return <svg {...shared}><circle cx="8" cy="8" r="4"/><path d="m11 11 9 9m-3-3 2-2m-5-1 2-2"/></svg>;
    case "lock":
      return <svg {...shared}><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>;
    case "mail":
      return <svg {...shared}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
    case "menu":
      return <svg {...shared}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
    case "monitor":
      return <svg {...shared}><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>;
    case "more":
      return <svg {...shared}><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/></svg>;
    case "people":
      return <svg {...shared}><circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 4.1a3 3 0 0 1 0 5.8M21 21v-2a6 6 0 0 0-4-5.7"/></svg>;
    case "plus":
      return <svg {...shared}><path d="M12 5v14M5 12h14"/></svg>;
    case "search":
      return <svg {...shared}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>;
    case "shield":
      return <svg {...shared}><path d="M12 2 4 5v6c0 5.2 3.4 9.7 8 11 4.6-1.3 8-5.8 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg>;
    case "sitemap":
      return <svg {...shared}><rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/><path d="M12 7v5M6 17v-2a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2"/></svg>;
    case "user-plus":
      return <svg {...shared}><circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2m3-13v6m-3-3h6"/></svg>;
  }
}
