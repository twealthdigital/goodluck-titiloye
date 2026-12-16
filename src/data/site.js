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
    // Figures from his resume.
    stats: [
      { value: 10, suffix: "+", label: "Blockchain\nprojects supported" },
      { value: 5000, suffix: "+", label: "New users\nacquired" },
      { value: 200, suffix: "%+", label: "Engagement\nincrease" },
    ],
    // Contact links, taken from his resume.
    socials: [
      { icon: "x", label: "X", href: "https://x.com/iam_smith02" },
      { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/oluwaferanmi-david-55654b37b" },
      { icon: "telegram", label: "Telegram", href: "https://t.me/iam_smith02" },
      { icon: "email", label: "Email", href: "mailto:smithofweb3@gmail.com" },
      { icon: "phone", label: "Call 0915 993 4185", href: "tel:+2349159934185" },
      { icon: "whatsapp", label: "WhatsApp 0915 993 4185", href: "https://wa.me/2349159934185" },
    ],
  },
  about: {
    // Taken from his resume (Orboltlabs comes from the hero).
    heading: "I grow Web3 projects.",
    accent: "Partners, people, users.",
    text: "I’m Goodluck, working in business development, content and community. I do business development at Pard Wallet, manage outreach at CryptoAuto and represent Arbitrum as an ambassador. I’m also building Orboltlabs.",
    focus: [
      { title: "Partnerships", text: "Deals with blockchain projects, DAOs and DeFi protocols, including token integrations." },
      { title: "Community and content", text: "Articles, X threads and conversations that get people involved and keep them around." },
      { title: "Go-to-market", text: "Growth campaigns, outreach and KOL collaborations that bring in users." },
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
