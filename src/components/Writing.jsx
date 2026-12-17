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

// Gets X ready in the background so the posts are usually already there when you scroll to them:
// open the connections it needs, then download its script. It starts on the visitor's first
// scroll or tap (they are heading down the page), or a few seconds after load if they just sit.
// None of this runs during the first paint, so it never slows the top of the page.
let warmed = false, markWarm;
const warmReady = new Promise((r) => { markWarm = r; });
function warm() {
  if (warmed) return;
  warmed = true;
  markWarm();
  for (const href of ["https://platform.twitter.com", "https://syndication.twitter.com", "https://pbs.twimg.com"]) {
    const l = document.createElement("link");
    l.rel = "preconnect";
    l.href = href;
    document.head.appendChild(l);
  }
  loadX().catch(() => {});
}

function parse(url) {
  const m = url.match(/x\.com\/([^/]+)\/status\/(\d+)/);
  return { handle: m?.[1] ?? "", id: m?.[2] ?? "" };
}

// Shows the live post when X lets it load. Until then (or if it is blocked)
// a card that opens the post stays visible, so there is always something to tap.
function Post({ url, label, date }) {
  const { handle, id } = parse(url);
  const wrap = useRef(null);
  const box = useRef(null);
  const [live, setLive] = useState(false);

  // Posts are built a few screens early (the swap from card to post happens off screen)
  useEffect(() => {
    let cancelled = false;
    const el = box.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      warmReady
        .then(loadX)
        .then((twttr) => cancelled ? null : twttr.widgets.createTweet(id, el.appendChild(document.createElement("div")), { theme: "dark", conversation: "none", dnt: true, align: "center" }))
        .then((node) => { if (!cancelled && node) setLive(true); })
        .catch(() => {});
    }, { rootMargin: "2500px 0px" });
    io.observe(wrap.current);
    return () => { cancelled = true; io.disconnect(); if (el) el.innerHTML = ""; };
  }, [id]);

  return (
    <div className="post" ref={wrap}>
      <p className="post__label"><span>{label}</span><time>{date}</time></p>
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

  useEffect(() => {
    const events = ["scroll", "pointerdown", "touchstart", "keydown"];
    const start = () => { events.forEach((e) => window.removeEventListener(e, start)); clearTimeout(t); warm(); };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    const t = setTimeout(start, 5000);
    return () => { events.forEach((e) => window.removeEventListener(e, start)); clearTimeout(t); };
  }, []);

  return (
    <section id="posts" className="writing" aria-labelledby="writing-heading">
      <div className="writing__inner">
        <header className="writing__head">
          <h2 id="writing-heading">{heading} <span>{accent}</span></h2>
          <p>{text}</p>
        </header>
        <ul className="posts">
          {posts.map((p) => <li key={p.url}><Post {...p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
