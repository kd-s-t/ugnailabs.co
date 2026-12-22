import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy · Evo · UgnAI Labs Co.",
  description:
    "Privacy policy for Evo, the offline Mac coding AI app from UgnAI Labs Co.",
};

export default function EvoPrivacyPage() {
  return (
    <LegalPage
      title="Evo Privacy"
      description="How Evo (macOS) handles data on your Mac. No account. No Evo cloud for your code."
      updated="24 Nov 2026"
      backHref="/products/evo"
      backLabel="Evo"
    >
      <LegalSection title="Summary">
        <p>
          Evo runs on your Mac. Chats and projects stay on your device.
          There is no account or sign in. We keep a purchase record for serial
          keys. We do not receive your prompts or code.
        </p>
      </LegalSection>

      <LegalSection title="What Evo stores on your Mac">
        <p>
          <span className="font-medium text-brand-ink">Chat history</span>,
          stored in the app on your Mac.
        </p>
        <p>
          <span className="font-medium text-brand-ink">Settings</span>, stored
          on your Mac.
        </p>
        <p>
          <span className="font-medium text-brand-ink">
            Open folders / edits
          </span>
          , on your disk, under your control.
        </p>
        <p>
          <span className="font-medium text-brand-ink">
            Usage / electricity estimates
          </span>
          , local only (for example{" "}
          <code className="text-brand-ink">usage.evo</code> in a
          project).
        </p>
        <p>None of the above is sent to UgnAI Labs Co.</p>
      </LegalSection>

      <LegalSection title="What we do not collect">
        <p>
          No account. We do not sell personal data. The shipping build of
          Evo does not include third party analytics SDKs that phone home
          about your prompts or code.
        </p>
      </LegalSection>

      <LegalSection title="Online checks">
        <p>
          When your Mac is online, Evo may fetch a public version file
          from GitHub. Those requests do not include your chats or project
          files.
        </p>
      </LegalSection>

      <LegalSection title="Third party software on your machine">
        <p>
          Evo talks to Ollama (or similar local runtimes) and model files
          you download. Those tools and model providers have their own terms and
          privacy practices. Traffic stays on your Mac unless you configure a
          remote URL or use a model host that leaves your device.
        </p>
      </LegalSection>

      <LegalSection title="Purchases">
        <p>
          PayPal processes the payment. We store the buyer email, serial key,
          PayPal payment id, version, and purchase date so we can email the
          serial and verify a previous purchase for the next major version.
          Unlocking Evo uses the serial key. There is no login.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          Evo is a developer tool. It is not directed at children under
          13.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this policy. The effective date above will change when
          we do. Continued use after an update means you accept the revised
          policy.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          UgnAI Labs Co.{" "}
          <a
            href="mailto:kendantinio@gmail.com"
            className="font-medium text-brand-blue underline-offset-2 hover:underline"
          >
            kendantinio@gmail.com
          </a>
          {", "}
          <Link
            href="/products/evo/terms"
            className="font-medium text-brand-blue underline-offset-2 hover:underline"
          >
            Terms
          </Link>
          {", "}
          <a
            href="https://github.com/kd-s-t/biri/issues"
            className="font-medium text-brand-blue underline-offset-2 hover:underline"
          >
            GitHub Issues
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
