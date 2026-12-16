import { useEffect } from "react";
import { site } from "../data/site.js";

// Loads X's official embed script once, then asks it to turn the links below into live posts.
function loadWidgets() {
  if (window.twttr?.widgets) { window.twttr.widgets.load(); return; }
  if (document.getElementById("x-widgets")) return;
  const s = document.createElement("script");
  s.id = "x-widgets"; s.async = true; s.src = "https://platform.twitter.com/widgets.js";
  document.body.appendChild(s);
}

export default function Writing() {
  const { heading, accent, text, posts } = site.writing;
  useEffect(loadWidgets, []);
  return (
    <section id="writing" className="writing" aria-labelledby="writing-heading">
      <div className="writing__inner">
        <header className="writing__head">
          <h2 id="writing-heading">{heading} <span>{accent}</span></h2>
          <p>{text}</p>
        </header>
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.url}>
              <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true" data-conversation="none">
                <a href={p.url} target="_blank" rel="noreferrer">View this post on X</a>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
