import { Header } from "@hirakada/ui";

import {
  DOMAIN,
  navigation,
} from "@hirakada/config";

export default function AppHeader() {
  return (
    <Header
      logo="/brand/logo.svg"
      logoAlt="Hirakada"
      logoHref={DOMAIN.web}
      affiliateHref={DOMAIN.affiliate}
      items={navigation}
      internalUrls={[
        DOMAIN.web,
        DOMAIN.portfolio,
        DOMAIN.affiliate,
      ]}
    />
  );
}