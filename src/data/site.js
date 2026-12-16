// Single source of truth for header content.
// Later this file can be swapped for CMS / API data without touching components.
export const site = {
  name: "Goodluck Titiloye",
  cta: { label: "Let's talk", href: "#contact" },
  cv: { label: "CV", href: "/cv.pdf", fileName: "Oluwaferanmi-Smith-David-Resume.pdf" },
  hero: {
    alias: "(Smith)",
    role: "Web3 entrepreneur, founder and growth operator",
    intro: "I build Web3 ventures and grow them through business development, partnerships and go-to-market strategy.",
    photo: "/images/portrait.webp",
    building: { label: "Currently building", name: "Orboltlabs", text: "An AI execution layer for Solana, powered by our own agentic AI." },
    action: { label: "View ventures", href: "#ventures" },
    // Replace each href with the real profile link.
    socials: [
      { label: "X", href: "#contact" },
      { label: "LinkedIn", href: "#contact" },
      { label: "Telegram", href: "#contact" },
    ],
  },
  nav: [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "ventures", label: "Ventures" },
    { id: "milestones", label: "Milestones" },
    { id: "writing", label: "Writing" },
  ],
};
