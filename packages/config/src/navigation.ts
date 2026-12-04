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
    label: "Blog",
    href: `${DOMAIN.web}/blog`,
  },
] as const;