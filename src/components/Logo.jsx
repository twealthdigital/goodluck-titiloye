export default function Logo({ name }) {
  const [first, ...rest] = name.split(" ");
  return (
    <a className="logo" href="#top" aria-label={`${name}, back to top`}>
      <span className="logo__first">{first}</span>{" "}
      <span className="logo__last">{rest.join(" ")}</span>
    </a>
  );
}
