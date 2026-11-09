type IconProps = {
  name: string;
  className?: string;
};

export function Icon({ name, className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <Glyph name={name} />
    </svg>
  );
}

function Glyph({ name }: { name: string }) {
  switch (name) {
    case "arrow":
      return (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      );
    case "menu":
      return (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      );
    case "close":
      return (
        <>
          <path d="M6 6 18 18" />
          <path d="M18 6 6 18" />
        </>
      );
    case "rocket":
      return (
        <>
          <path d="M14 10a6 6 0 0 0-8.5 8.5" />
          <path d="M14.5 4.5c2.5.4 4.6 2.5 5 5L15 14l-5-5 4.5-4.5Z" />
          <path d="M9 15c-1.5.5-3 2-3.5 3.5C7 18 8.5 16.5 9 15Z" />
          <path d="M14 10a2 2 0 0 1-2 2" />
        </>
      );
    case "users":
      return (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
          <circle cx="9.5" cy="7" r="3" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 4.13a3 3 0 0 1 0 5.75" />
        </>
      );
    case "award":
      return (
        <>
          <circle cx="12" cy="9" r="6" />
          <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />
        </>
      );
    case "thumb":
      return (
        <>
          <path d="M7 11v10" />
          <path d="M7 11h3l2.2-6.2A1.8 1.8 0 0 1 14 3.5 2 2 0 0 1 16 5.5V11h3.2a2 2 0 0 1 2 2.3l-1 6.2a2 2 0 0 1-2 1.5H9.5A2.5 2.5 0 0 1 7 18.5" />
        </>
      );
    case "spark":
      return (
        <>
          <path d="M12 3v4" />
          <path d="M12 17v4" />
          <path d="m4.9 6.5 2.8 2.8" />
          <path d="m16.3 14.7 2.8 2.8" />
          <path d="M3 12h4" />
          <path d="M17 12h4" />
          <path d="m4.9 17.5 2.8-2.8" />
          <path d="m16.3 9.3 2.8-2.8" />
        </>
      );
    case "handshake":
      return (
        <>
          <path d="m11 13 1.5 1.5a2 2 0 0 0 3-2L13 10" />
          <path d="m7 12 2-2 3 1" />
          <path d="m3 14 4 4 2-2" />
          <path d="m14 8 3-3 4 4-3 3" />
          <path d="m16 14 2 2 3-3" />
        </>
      );
    case "gem":
      return (
        <>
          <path d="M6 3h12l4 6-10 12L2 9Z" />
          <path d="M2 9h20" />
          <path d="M12 21 8 9l4-6 4 6" />
        </>
      );
    case "terminal":
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m7 9 3 3-3 3" />
          <path d="M12 15h5" />
        </>
      );
    case "monitor":
      return (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </>
      );
    case "phone":
      return (
        <>
          <rect x="7" y="2.5" width="10" height="19" rx="2" />
          <path d="M11 18.5h2" />
        </>
      );
    case "workflow":
      return (
        <>
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="15" y="15" width="6" height="6" rx="1" />
          <path d="M6 9v3a3 3 0 0 0 3 3h6" />
          <path d="m13 13 2 2-2 2" />
        </>
      );
    case "cloud":
      return (
        <>
          <path d="M7 18h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.5-1.5A4 4 0 0 0 7 18Z" />
          <path d="M12 12v5" />
          <path d="m9.5 14.5 2.5-2.5 2.5 2.5" />
        </>
      );
    case "headset":
      return (
        <>
          <path d="M4 13a8 8 0 0 1 16 0" />
          <path d="M4 13v4a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2Z" />
          <path d="M20 13v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Z" />
          <path d="M18 19a4 4 0 0 1-4 2h-2" />
        </>
      );
    case "search":
      return (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </>
      );
    case "list":
      return (
        <>
          <path d="M9 7h11" />
          <path d="M9 12h11" />
          <path d="M9 17h11" />
          <path d="M4 7h.01" />
          <path d="M4 12h.01" />
          <path d="M4 17h.01" />
        </>
      );
    case "code":
      return (
        <>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13 6-2 12" />
        </>
      );
    case "flag":
      return (
        <>
          <path d="M5 21V4" />
          <path d="M5 4h11l-1.5 4L16 12H5" />
        </>
      );
    case "chart":
      return (
        <>
          <path d="M4 19h16" />
          <path d="m5 15 4-5 3 3 6-7" />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 8.5 4.2-1.3 7-4.3 7-8.5V6Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      );
    case "mail":
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </>
      );
    case "chevron-left":
      return <path d="m15 6-6 6 6 6" />;
    case "chevron-right":
      return <path d="m9 6 6 6-6 6" />;
    case "linkedin":
      return (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 11v6" />
          <path d="M8 8h.01" />
          <path d="M12 17v-4a2 2 0 0 1 4 0v4" />
        </>
      );
    case "instagram":
      return (
        <>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M17.5 6.5h.01" />
        </>
      );
    case "github":
      return (
        <path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.2a11.7 11.7 0 0 0-6 0C6.6 1.6 5.6 1.9 5.6 1.9a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 8.3c0 4.6 2.8 5.6 5.5 6a2.8 2.8 0 0 0-.8 2.2V22" />
      );
    default:
      return null;
  }
}
