import { Footer } from "@hirakada/ui";
import { navigation, socialLinks } from "@hirakada/config";

export default function AppFooter() {
  return (
    <Footer
      brand="Hirakada"
      href="/"
      startYear={2026}
      navigation={[
        ...navigation,
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms" },
      ]}
      socials={socialLinks}
    />
  );
}