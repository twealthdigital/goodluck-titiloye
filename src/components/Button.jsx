// Reusable button. Every button on the site should use this so the hover
// effect (orange wave, white text, call icon sliding in) stays consistent.
// Renders an <a> when href is given, otherwise a <button>.
export default function Button({ href, children, icon = true, className = "", ...rest }) {
  const Tag = href ? "a" : "button";
  const props = href ? { href } : { type: "button" };
  return (
    <Tag className={`btn ${className}`.trim()} {...props} {...rest}>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </span>
      )}
      <span className="btn__label">{children}</span>
    </Tag>
  );
}
