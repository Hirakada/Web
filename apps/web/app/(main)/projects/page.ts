import { redirect } from "next/navigation";
import { DOMAIN } from "@hirakada/config";

export default function ProjectsPage() {
  redirect(DOMAIN.portfolio);
}
