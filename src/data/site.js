// Single source of truth for header content.
// Later this file can be swapped for CMS / API data without touching components.
export const site = {
  name: "Goodluck Titiloye",
  cta: { label: "Let's talk", href: "#contact" },
  cv: { label: "CV", href: "/cv.pdf", fileName: "Oluwaferanmi-Smith-David-Resume.pdf" },
  nav: [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "ventures", label: "Ventures" },
    { id: "milestones", label: "Milestones" },
    { id: "writing", label: "Writing" },
  ],
};
