import { site } from "../data/site.js";
import Button from "./Button.jsx";

const downloadIcon = (
  <svg className="cv__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12m-5-5 5 5 5-5M4 21h16" />
  </svg>
);

export default function CvButton({ className = "", label = site.cv.label, ...rest }) {
  return (
    <Button
      className={`cv ${className}`.trim()}
      href={site.cv.href}
      download={site.cv.fileName}
      aria-label="Download CV"
      icon={false}
      {...rest}
    >
      {downloadIcon}
      {label}
    </Button>
  );
}
