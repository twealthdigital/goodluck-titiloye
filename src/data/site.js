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
    building: { label: "Currently building", name: "Orboltlabs", text: "Agentic AI Execution Infrastructure for Solana.", cta: "View", href: "https://orboltlabs.vercel.app/" },
    action: { label: "View ventures", href: "#ventures" },
    // Figures from his resume.
    stats: [
      { value: 10, suffix: "+", label: "Blockchain\nprojects supported" },
      { value: 5000, suffix: "+", label: "New users\nacquired" },
      { value: 200, suffix: "%+", label: "Engagement\nincrease" },
    ],
    // Contact links, taken from his resume.
    socials: [
      { icon: "x", label: "X", href: "https://x.com/tgoluwaferanmi" },
      { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/tgoodlucko" },
      { icon: "telegram", label: "Telegram", href: "https://t.me/tgoluwaferanmi" },
      { icon: "email", label: "Email", href: "mailto:titiloyegoluwaferanmi@gmail.com" },
      { icon: "phone", label: "Call 09138755400", href: "tel:+2349138755400" },
      { icon: "whatsapp", label: "WhatsApp 09138755400", href: "https://wa.me/2349138755400" },
    ],
  },
  about: {
    // Taken from his resume (Orboltlabs comes from the hero).
    heading: "I grow Web3 projects.",
    accent: "Partners, people, users.",
    text: "I’m Goodluck, working in business development, content and community. I build *Web3 ventures* and grow them through partnerships and *go-to-market* strategy. I do business development at Pard Wallet, manage outreach at CryptoAuto and represent Arbitrum as an ambassador. I’m also building Orboltlabs.",
    focus: [
      { title: "Partnerships", text: "Deals with blockchain projects, DAOs and DeFi protocols, including token integrations." },
      { title: "Community and content", text: "Articles, X threads and conversations that get people involved and keep them around." },
      { title: "Go-to-market", text: "Growth campaigns, outreach and KOL collaborations that bring in users." },
    ],
  },
  experience: {
    heading: "Where I’ve been working.",
    accent: "Six Web3 teams.",
    text: "Business development and ambassador roles at Web3 teams. Each one is about getting a project in front of the right people and keeping them engaged.",
    // Taken from his resume. Image slots: set `src` (e.g. "/images/experience/pard-wallet-1.webp") to replace a placeholder.
    roles: [
      {
        id: "pard-wallet",
        company: "Pard Wallet",
        role: "Business Development",
        period: "July 2025",
        bold: true,
        summary: "I own partnerships and ecosystem growth for Pard Wallet, turning relationships with other Web3 teams into real reach for the product.",
        points: [
          "Secured partnerships with blockchain projects, DAOs and DeFi protocols, including token integrations and exchange collaborations.",
          "Led ecosystem growth initiatives and community-driven campaigns to widen adoption and build trust in the brand.",
          "Built and manage the strategic relationships that raise Pard Wallet’s visibility across the Web3 and DeFi space.",
        ],
        images: [
          { label: "Pard Wallet logo", src: "/images/experience/pard-wallet-logo.webp", w: 256, h: 256, kind: "logo" },
          { label: "Pard Wallet on X", src: null },
        ],
      },
      {
        id: "arbitrum",
        company: "Arbitrum",
        role: "Ambassador",
        period: "July 2025",
        summary: "I explain Arbitrum’s Layer 2 scaling to the people who build on it and use it, in plain language and from their point of view.",
        points: [
          "Create and share educational content that promotes Arbitrum’s scaling solutions and amplifies ecosystem updates.",
          "Talk with developers and users about what speed, scalability and lower costs mean for them in practice.",
          "Support community discussions and awareness campaigns that help new users adopt Arbitrum and keep its presence strong in Web3.",
        ],
        images: [
          { label: "Arbitrum logo", src: "/images/experience/arbitrum-logo.webp", w: 256, h: 256, kind: "logo" },
          { label: "Arbitrum on X", src: "/images/experience/arbitrum-profile.webp", w: 591, h: 1280, kind: "screenshot" },
        ],
      },
      {
        id: "zivoe",
        company: "Zivoe",
        role: "Ambassador",
        period: "June 2025",
        summary: "I put Zivoe’s DeFi solutions in front of crypto-native users, institutions and DeFi participants worldwide.",
        points: [
          "Write articles and X threads that show what Zivoe’s DeFi solutions do and why they matter.",
          "Start and sustain community discussions that lift the project’s visibility and sharpen its positioning.",
          "Build awareness and engagement across crypto-native users, institutions and the wider global DeFi audience.",
        ],
        images: [
          { label: "Zivoe logo", src: "/images/experience/zivoe-logo.webp", w: 200, h: 200, kind: "logo" },
          { label: "Zivoe on X", src: "/images/experience/zivoe-profile.webp", w: 591, h: 1280, kind: "screenshot" },
        ],
      },
      {
        id: "quranium",
        company: "Quranium",
        role: "Ambassador",
        period: "June 2025",
        summary: "I help Quranium’s mission land with the Web3 community, working closely with the core team so the message stays consistent.",
        points: [
          "Produce tailored content that explains Quranium’s mission and value within the Web3 ecosystem.",
          "Drive conversations on social platforms to widen visibility and engagement.",
          "Work with the core team on consistent messaging that attracts supporters and keeps them.",
        ],
        images: [
          { label: "Quranium logo", src: "/images/experience/quranium-logo.webp", w: 256, h: 256, kind: "logo" },
          { label: "Quranium on X", src: null },
        ],
      },
      {
        id: "skytrade",
        company: "SkyTrade",
        role: "Ambassador",
        period: "June 2025",
        summary: "I tell SkyTrade’s story and bring people into its community, from first-time users to long-standing traders.",
        points: [
          "Produce engaging content that drives visibility and shows SkyTrade’s vision.",
          "Encourage active community participation and help new users get onboarded.",
          "Support campaigns that build momentum among traders and long-term community members.",
        ],
        images: [
          { label: "SkyTrade logo", src: "/images/experience/skytrade-logo.webp", w: 256, h: 256, kind: "logo" },
          { label: "SkyTrade on X", src: "/images/experience/skytrade-profile.webp", w: 591, h: 1280, kind: "screenshot" },
        ],
      },
      {
        id: "victus-global",
        company: "Victus Global",
        role: "Business Development Manager",
        // No dates yet: add `period: "..."` when known.
        summary: "I worked as Business Development Manager at Victus Global, a Web3 digital asset firm that pairs trading and liquidity services with venture funding for blockchain projects.",
        points: [
          "Victus Global provides institutional OTC trading, market making and token liquidity across exchanges.",
          "In August 2025 the firm launched a $10 million fund to back low cap blockchain projects that already show traction and market fit.",
          "It also runs VictusMarkets, a platform for currency hedging and stablecoin FX.",
        ],
        images: [
          { label: "Victus Global logo", src: "/images/experience/victus-global-logo.webp", w: 256, h: 256, kind: "logo" },
          { label: "Victus Global on X", src: null },
        ],
      },
    ],
  },
  ventures: {
    heading: "What I’m building.",
    accent: "Founded by me.",
    // Add another object to `items` to show a new venture.
    items: [
      {
        name: "Orboltlabs",
        role: "Founder",
        tagline: "Agentic AI Execution Infrastructure for Solana.",
        // Copy below is the client's approved wording. Do not reword it without their sign-off.
        paragraphs: [
          "Orboltlabs is building an AI-powered execution infrastructure that enables users to interact with the Solana blockchain through natural language using our own agentic AI.",
          "Rather than relying on external AI assistants, Orboltlabs provides its own AI agent that understands user instructions, coordinates the underlying execution infrastructure, and facilitates supported on-chain operations.",
        ],
        visionLabel: "Product Vision",
        vision: [
          "Our vision is to make blockchain interaction more accessible by removing the complexity of traditional Web3 interfaces.",
          "We are building beyond a token launchpad. Token creation and launching are initial applications of a broader AI execution infrastructure designed to support more Solana operations over time.",
        ],
        website: "https://orboltlabs.vercel.app/",
        links: [
          { label: "X", href: "https://x.com/orboltlabs" },
          { label: "Telegram", href: "https://t.me/orboltlabsannouncement" },
        ],
        flowLabel: "Our architecture",
        flow: ["User", "Orboltlabs AI Agent", "Orboltlabs Execution Infrastructure", "Solana Blockchain", "Transaction Result"],
        capabilitiesLabel: "Core Product Capabilities",
        capabilities: [
          { title: "Token Creation", text: "Create and deploy tokens on Solana through conversational instructions." },
          { title: "Liquidity Operations", text: "Support liquidity-related operations within the Solana ecosystem." },
          { title: "Token Management", text: "Manage supported token operations through the AI agent." },
          { title: "Transaction Intelligence", text: "Access and track relevant on-chain transaction activity." },
          { title: "AI-Powered Execution", text: "Translate natural-language instructions into structured blockchain operations." },
        ],
      },
    ],
  },
  milestones: {
    heading: "How I got here.",
    accent: "One step at a time.",
    // Dates from his resume. Add a new object to show a new milestone.
    items: [
      { date: "January 2024", title: "Started law school", text: "Began a Bachelor of Law (LLB) at Wesley University, Ondo State." },
      { date: "June 2025", title: "Entered Web3 as an ambassador", text: "Joined Zivoe, Quranium and SkyTrade, creating content and growing their communities." },
      { date: "July 2025", title: "Stepped into business development", text: "Took on Business Development at Pard Wallet, Outreach Manager at CryptoAuto and an ambassador role with Arbitrum." },
      { date: "The results so far", title: "10+ projects supported", text: "Helped bring in 5,000+ new users, lift engagement by 200%+ and form strategic partnerships across the ecosystem." },
      { date: "Now", title: "Building Orboltlabs", text: "Founder of Orboltlabs, an AI × Web3 infrastructure company building its own intelligent execution layer for Solana." },
    ],
  },
  footer: {
    heading: "Got something in Web3?",
    accent: "Let’s build it.",
    text: "Partnerships, growth, go-to-market or a venture you want to talk through. My inbox is open.",
    buttons: [
      { label: "Message me on Telegram", href: "https://t.me/tgoluwaferanmi" },
      { icon: "x", label: "Message me on X", href: "https://x.com/tgoluwaferanmi" },
      { icon: "whatsapp", label: "Message me on WhatsApp", href: "https://wa.me/2349138755400" },
    ],
  },
  writing: {
    heading: "Posts for the community.",
    accent: "Threads and posts on X.",
    text: "Short posts and threads that explain projects in plain language. Tap a post to read it, reply or share it on X.",
    posts: [
      { label: "Post 01", date: "Mar 2026", url: "https://x.com/tgoluwaferanmi/status/2034191439937077293" },
      { label: "Post 02", date: "Jan 2026", url: "https://x.com/tgoluwaferanmi/status/2014726611992445158" },
      { label: "Post 03", date: "Jan 2026", url: "https://x.com/tgoluwaferanmi/status/2011478698705199460" },
      { label: "Post 04", date: "Jan 2026", url: "https://x.com/tgoluwaferanmi/status/2008489747929264161" },
    ],
  },
  nav: [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "ventures", label: "Ventures" },
    { id: "milestones", label: "Milestones" },
    { id: "posts", label: "Posts" },
  ],
};
