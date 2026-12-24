export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** Ikon Tokopedia sederhana (tas belanja bermata), mengikuti currentColor */
export function TokopediaIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9 6.2a3 3 0 0 1 6 0v.8h-1.6v-.8a1.4 1.4 0 0 0-2.8 0v.8H9v-.8Z" />
      <path
        fillRule="evenodd"
        d="M4.6 7.6h14.8l-.9 11.6a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8L4.6 7.6Zm4.9 9.3a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Zm5 0a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z"
      />
      <circle cx="9.9" cy="14.3" r="0.9" />
      <circle cx="14.1" cy="14.3" r="0.9" />
    </svg>
  );
}
