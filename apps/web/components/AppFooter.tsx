import { Footer } from "@hirakada/ui";
import { navigation, socialLinks } from "@hirakada/config";

const footerNavigation = [
  ...navigation,
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms of Service",
    href: "/terms-of-service",
  },
] as const;

export default function AppFooter() {
  return (
    <Footer
      brand="Hirakada"
      href="/"
      startYear={2026}
      navigation={footerNavigation}
      socials={socialLinks}
    />
  );
}