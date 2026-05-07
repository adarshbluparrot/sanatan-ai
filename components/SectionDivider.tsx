export default function SectionDivider({ symbol = '❋' }: { symbol?: string }) {
  return (
    <div className="section-divider py-2" aria-hidden="true">
      <div className="section-divider__line" />
      {/* Left petal */}
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="flex-shrink-0 mx-1 opacity-40">
        <path d="M0 7 Q7 0 14 7 Q7 14 0 7Z" fill="#C59B27" />
      </svg>
      {/* Centre symbol */}
      <span className="section-divider__symbol">{symbol}</span>
      {/* Right petal */}
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="flex-shrink-0 mx-1 opacity-40">
        <path d="M28 7 Q21 0 14 7 Q21 14 28 7Z" fill="#C59B27" />
      </svg>
      <div className="section-divider__line--right section-divider__line" />
    </div>
  );
}
