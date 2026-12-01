const glyphs = {
  cat: (
    <>
      <path d="M3.5 11.3 4 4.5q.5-1 1.5-.2l4 3q2.8-.8 5.4 0" />
      <path
        strokeDasharray="2.9 3.7"
        d="m15 7 4.2-3q.8-.5 1 .7l.5 6c3.8 8.1-2.2 10.5-9.2 10.1"
      />
      <path d="M11.5 20.8C4 21 0 17.5 3.5 11.3" />
      <circle cx="8.2" cy="12.7" r=".85" fill="currentColor" stroke="none" />
      <path
        d="m15 11.7 2.3 2.2m0-2.2L15 14m-5.4 1.5q1.4 1.6 2.6-.4 1 1.8 2.3.4"
        strokeWidth="1.35"
      />
    </>
  ),
  atom: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(34 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-34 12 12)" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
    </>
  ),
  github: (
    <>
      <path d="M9 20c-6 2-5-3-7-3m14 5v-4a4 4 0 0 0-1-3c3.3-.4 6.8-1.6 6.8-7a5 5 0 0 0-1.4-3.6c.2-1 .2-2.3-.3-3.3 0 0-1.1-.3-3.5 1.3a13 13 0 0 0-7.1 0C7 0.8 6 1.1 6 1.1a5 5 0 0 0-.4 3.3A5 5 0 0 0 4.2 8c0 5.4 3.5 6.6 6.8 7a4 4 0 0 0-1.1 3v4" />
    </>
  ),
  file: (
    <>
      <path d="M5 2h9l5 5v15H5Zm9 0v6h5M8 13h8m-8 4h6" />
    </>
  ),
  pdf: (
    <>
      <path d="M12 2v12m-4-4 4 4 4-4M4 16v4h16v-4" />
    </>
  ),
  building: (
    <>
      <path d="m2 8 10-5 10 5Zm2 13h16M6 10v8m6-8v8m6-8v8" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </>
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  scholar: <path d="M2 9l10-5 10 5-10 5Zm4 2v5q6 5 12 0v-5m4-2v7" />,
  linkedin: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      <path d="M7.5 11v6.5m4-6.5v6.5m0-3.5c0-4 6-4 6 0v3.5" />
    </>
  ),
  phone: (
    <>
      <path d="m5 3 3 0 2 5-2.2 2c1 2.8 4 5.5 6.8 6.8l2-2.3 4.4 2v3q0 2-2 2C12 22 2 12 2 5q0-2 3-2Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 22S4.5 14 4.5 9a7.5 7.5 0 0 1 15 0c0 5-7.5 13-7.5 13Z" />
      <circle cx="12" cy="9" r="2.2" />
    </>
  ),
};
export function InkIcon({ name }: { name: keyof typeof glyphs }) {
  return (
    <svg
      className="ico"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {glyphs[name]}
    </svg>
  );
}
