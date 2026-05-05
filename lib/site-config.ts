export const siteConfig = {
  name: "MCC Deveolper",
  shortName: "MCC DEVEOLPER",
  tagline: "Building the future of Islamabad with precision, durability, and unwavering commitment to quality.",
  url: "https://mccdeveolper.com",
  primaryCta: { label: "Request a Bid", href: "/contact" },

  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ] as const,

  contact: {
    addressLines: ["Zamzam Market", "Ternol", "Islamabad, Pakistan"],
    address: ["Zamzam Market, Ternol,", "Islamabad, Pakistan"],
    phone: "+92 314 9922677",
    whatsapp: "+92 314 9922677",
    hours: "Mon – Fri, 9:00 AM – 6:00 PM",
    email: "projects@mccdeveolper.com",
    emailSecondary: "bids@mccdeveolper.com",
  },

  footer: {
    expertise: [
      { label: "Building Construction", href: "/services#building" },
      { label: "Asphalt Paving", href: "/services#paving" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },

  socials: [
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
  ] as const,
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
