export interface SocialLink { name: string; href: string }
export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}
export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Slipstream",
  tagline: "An electric bike collective in Portland. Builds, service, group rides.",
  email: "shop@slipstream.palmstreetweb.design",
  phone: "(503) 555-0152",
  address: "2418 SE Division Street, Portland, OR 97202",
  url: "https://slipstream.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/slipstream.pdx" },
    { name: "Strava", href: "https://strava.com/clubs/slipstream-pdx" },
    { name: "Newsletter", href: "https://slipstream.substack.com" },
  ],
  brand: {
    accent: "#D7FF3D",
    onAccent: "#0F0F12",
    bg: "#0F0F12",
    ink: "#F4F4F1",
    inkMuted: "#7B7B85",
  },
};
