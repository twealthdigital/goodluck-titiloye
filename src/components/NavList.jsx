import { useLayoutEffect, useRef, useState } from "react";

// Desktop nav links with one shared underline that slides to the hovered
// or focused link, then back to the active one.
export default function NavList({ items, current }) {
  const listRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [line, setLine] = useState(null);
  const target = hovered ?? current;

  useLayoutEffect(() => {
    const list = listRef.current;
    const measure = () => {
      const link = list.querySelector(`[href="#${target}"]`);
      if (!link || !link.offsetWidth) return setLine(null);
      // offsetWidth ignores the active link's scale, so apply it here
      const scale = target === current ? 1.14 : 1;
      const width = link.offsetWidth * scale;
      setLine({ width, x: link.offsetLeft - (width - link.offsetWidth) / 2 });
    };
    measure();
    // re-measure when fonts load or the nav appears at desktop width
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [target, current]);

  return (
    <ul
      className="nav__list"
      ref={listRef}
      onMouseLeave={() => setHovered(null)}
      onBlur={() => setHovered(null)}
    >
      {items.map((item) => (
        <li key={item.id}>
          <a
            className="nav__link"
            href={`#${item.id}`}
            aria-current={current === item.id ? "true" : undefined}
            onMouseEnter={() => setHovered(item.id)}
            onFocus={() => setHovered(item.id)}
          >
            {item.label}
          </a>
        </li>
      ))}
      {line && (
        <li
          className="nav__line"
          aria-hidden="true"
          style={{ width: line.width, transform: `translateX(${line.x}px)` }}
        />
      )}
    </ul>
  );
}
