export default function Logo({ name }) {
  return (
    <a className="logo" href="#top" aria-label={`${name} — back to top`}>
      <span className="logo__mark" aria-hidden="true" />
      <span className="logo__name">{name}</span>
    </a>
  );
}
