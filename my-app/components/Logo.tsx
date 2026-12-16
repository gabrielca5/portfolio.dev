export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" {...props}>
      <path className="logo-cima" d="M0 113L20 93V20H93L113 0H0Z" />
      <path
        className="logo-baixo"
        fillRule="evenodd"
        d="M120 120V15L15 120H39L64 95H100V120ZM100 79H80L100 59Z"
      />
    </svg>
  );
}
