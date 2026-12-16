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
    // Contact links, taken from his resume.
    socials: [
      { label: "X", href: "https://x.com/iam_smith02" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/oluwaferanmi-david-55654b37b" },
      { label: "Telegram", href: "https://t.me/iam_smith02" },
      { label: "Email", href: "mailto:smithofweb3@gmail.com" },
      { label: "0915 993 4185", href: "tel:+2349159934185" },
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
