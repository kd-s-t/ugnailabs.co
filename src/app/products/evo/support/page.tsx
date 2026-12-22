import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Support · Evo · UgnAI Labs Co.",
  description: "Support contact for Evo (macOS).",
};

export default function EvoSupportPage() {
  return (
    <LegalPage
      title="Evo Support"
      description="Email for Evo (macOS) support."
      updated="24 Nov 2026"
      backHref="/products/evo"
      backLabel="Evo"
    >
      <LegalSection title="Contact">
        <p>
          <a
            href="mailto:kendantinio@gmail.com"
            className="font-medium text-brand-ink underline-offset-4 hover:underline"
          >
            kendantinio@gmail.com
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
