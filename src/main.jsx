import { hydrate, render } from "preact";
import "./styles/global.css";
import App from "./App.jsx";

// The page is prerendered at build time, so hydrate it instead of rebuilding it.
const root = document.getElementById("root");
(root.hasChildNodes() ? hydrate : render)(<App />, root);
