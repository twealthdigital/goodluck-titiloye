import { renderToString } from "preact-render-to-string";
import App from "./App.jsx";

export { site } from "./data/site.js";
export const render = () => renderToString(<App />);
