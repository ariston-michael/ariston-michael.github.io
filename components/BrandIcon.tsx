/** Original computer mark shared by both editions of Ariston OS. */
export function BrandIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 5h24v18H4zM12 23v4m8-4v4M9 27h14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="miter" />
      <path d="m9 11 4 3-4 3m7 0h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
