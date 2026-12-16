import { useRef } from "react";
import { useOverDark } from "../hooks/useHeaderState.js";

export default function Logo({ name }) {
  const [first, ...rest] = name.split(" ");
  const ref = useRef(null);
  const onDark = useOverDark(ref);

  return (
    <a
      ref={ref}
      className={`logo${onDark ? " logo--on-dark" : ""}`}
      href="#top"
      aria-label={`${name}, back to top`}
    >
      <span className="logo__first">{first}</span>{" "}
      <span className="logo__last">{rest.join(" ")}</span>
    </a>
  );
}
