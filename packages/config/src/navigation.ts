import { DOMAIN } from "./domain";

export const navigation = [
  {
    label: "Home",
    href: DOMAIN.web,
  },
  {
    label: "Projects",
    href: DOMAIN.portfolio,
  },
  {
    label: "Journey",
    href: `${DOMAIN.web}/journey`,
  },
  {
    label: "Journal",
    href: `${DOMAIN.web}/journal`,
  },
] as const;