export default function Logo({ name }) {
  return (
    <a className="logo" href="#top" aria-label={`${name}, back to top`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M19 8.5A8 8 0 1 0 19.6 14H12.5" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="logo__name">
        {name}
        <span className="logo__dot">.</span>
      </span>
    </a>
  );
}
