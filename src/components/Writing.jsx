import { useEffect, useRef, useState } from "react";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "../data/site.js";

// Loads X's official embed script once and resolves with its widgets API.
let xScript;
function loadX() {
  if (window.twttr?.widgets) return Promise.resolve(window.twttr);
  xScript ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.onload = () => (window.twttr?.widgets ? resolve(window.twttr) : reject(new Error("no widgets")));
    s.onerror = () => { xScript = null; reject(new Error("blocked")); };
    document.body.appendChild(s);
  });
  return xScript;
}

function parse(url) {
  const m = url.match(/x\.com\/([^/]+)\/status\/(\d+)/);
  return { handle: m?.[1] ?? "", id: m?.[2] ?? "" };
}

// Shows the live post when X lets it load. Until then (or if it is blocked)
// a card that opens the post stays visible, so there is always something to tap.
function Post({ url }) {
  const { handle, id } = parse(url);
  const box = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const el = box.current;
    loadX()
      .then((twttr) => twttr.widgets.createTweet(id, el, { theme: "dark", conversation: "none", dnt: true, align: "center" }))
      .then((node) => { if (!cancelled && node) setLive(true); })
      .catch(() => {});
    return () => { cancelled = true; if (el) el.innerHTML = ""; };
  }, [id]);

  return (
    <div className="post">
      <div ref={box} className="post__live" hidden={!live} />
      {!live && (
        <a className="post__card" href={url} target="_blank" rel="noreferrer">
          <FaXTwitter aria-hidden="true" />
          <span className="post__who">{handle ? `@${handle}` : "Post on X"}</span>
          <span className="post__cta">Read this post on X</span>
        </a>
      )}
    </div>
  );
}

export default function Writing() {
  const { heading, accent, text, posts } = site.writing;
  return (
    <section id="writing" className="writing" aria-labelledby="writing-heading">
      <div className="writing__inner">
        <header className="writing__head">
          <h2 id="writing-heading">{heading} <span>{accent}</span></h2>
          <p>{text}</p>
        </header>
        <ul className="posts">
          {posts.map((p) => <li key={p.url}><Post url={p.url} /></li>)}
        </ul>
      </div>
    </section>
  );
}
