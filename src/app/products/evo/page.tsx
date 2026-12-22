import type { Metadata } from "next";
import { EvoPage } from "@/components/products/evo-page";

export const metadata: Metadata = {
  title: "Evo · UgnAI Labs Co.",
  description:
    "Meet the coding partner that lives on your Mac.",
  openGraph: {
    title: "Evo · UgnAI Labs Co.",
    description:
      "Meet the coding partner that lives on your Mac.",
    images: ["/products/evo-logo.png"],
  },
};

export default function Page() {
  return <EvoPage />;
}
