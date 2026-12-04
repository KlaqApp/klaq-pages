import { LegalPage } from "@/components/legal/LegalPage";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/i18n/metadata";

const { title, description } = getDictionary("en").legal.support;
export const metadata = buildMetadata("en", "/support/", { title: `${title} — Klaq`, description });

export default function Page() {
  return <LegalPage locale="en" doc="support" />;
}
