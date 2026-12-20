/** Logo propio de la biblioteca (SVG): un libro abierto. */
export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Logo Lecturas para Todos">
      <circle cx="24" cy="24" r="23" fill="#f59e0b" />
      <path d="M10 14h12c2 0 2 1 2 2v20c0-1-1-2-3-2H10z" fill="#fff" />
      <path d="M38 14H26c-2 0-2 1-2 2v20c0-1 1-2 3-2h11z" fill="#fef3c7" />
      <path d="M24 16v20" stroke="#14382a" strokeWidth="1.5" />
    </svg>
  );
}
