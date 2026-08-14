const iconPaths = {
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  copy: (
    <>
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  dumbbell: (
    <>
      <path d="M6 8v8M3.5 9.5v5M18 8v8M20.5 9.5v5M6 12h12" />
    </>
  ),
  flame: <path d="M13.8 2.5c.3 3-1.4 4.1-2.5 5.4-1 1.2-1.3 2.3-.6 3.8.5-1.6 1.6-2.5 2.9-3.4 2.3 1.7 4.2 4 4.2 7.2A5.8 5.8 0 0 1 12 21a5.8 5.8 0 0 1-5.8-5.5c0-2.9 1.6-5 3.5-6.9 1.8-1.8 3.4-3.4 4.1-6.1Z" />,
  leaf: <path d="M20 4.5C12 4 6 7.5 5.5 13.5c-.3 3.1 1.6 5.6 4.6 6.1 5.7 1 9-5.1 9.9-15.1ZM5 20c2.2-4.4 5.5-7.4 10-9.3" />,
  spark: <path d="m12 2 1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6L12 2Zm7 13 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  crown: <path d="m3 7 4 4 5-7 5 7 4-4-2 11H5L3 7Zm3 14h12" />,
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="3" />
      <path d="m16 10 5-3v10l-5-3" />
    </>
  ),
  phone: <path d="M7.2 3.5 10 7.8 7.9 10c1.4 3 3.6 5.2 6.6 6.6l2.2-2.1 4.3 2.8-.8 3.4c-.2.9-1 1.5-1.9 1.4C9.7 21 3 14.3 1.9 5.7c-.1-.9.5-1.7 1.4-1.9l3.9-.3Z" />,
  refresh: <path d="M20 7V3l-2 2a8 8 0 1 0 1.2 10M4 17v4l2-2" />,
  check: <path d="m5 12 4 4L19 6" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />,
  message: (
    <>
      <path d="M20 16a3 3 0 0 1-3 3H9l-5 3v-6a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v9Z" />
      <path d="M7 10h10M7 14h6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),
  moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
};

export function Icon({ name, className = "size-5", strokeWidth = 1.8 }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}
