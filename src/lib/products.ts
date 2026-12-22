import { loadXCourtPlayers } from "@/lib/xcourt-players";
import { loadYumisPlayers } from "@/lib/yumis-players";

export type Product = {
  name: string;
  blurb: string;
  href?: string;
  image?: string;
  /** Wide wordmark (e.g. X Court) instead of square mark. */
  wideImage?: boolean;
  /** Slightly larger wide wordmark slot. */
  wideImageLg?: boolean;
  comingSoon?: boolean;
  /** Badge text when comingSoon (default: Coming soon). */
  statusLabel?: string;
  /** Linked rows show Live unless this is false. */
  live?: boolean;
  tag: string;
  /** Acronym expansion shown under the name. */
  meaning?: string;
  /** Tailwind-friendly accent for mark / hover (e.g. UgnAI red). */
  accent?: "red" | "brand";
  /** Registered / active users. */
  users?: number;
  /** Platform / capability marks shown on the row. */
  platforms?: Array<
    "ios" | "android" | "macos" | "web" | "ai" | "blockchain" | "ar" | "eeg" | "npm"
  >;
};

export const products: Product[] = [
  {
    name: "SplitSafe",
    tag: "Payments",
    blurb:
      "Trustless escrow and split payments on ICP with ckBTC and milestone settlement.",
    href: "/products/splitsafe",
    image: "/products/splitsafe-logo.png",
    wideImage: true,
    wideImageLg: true,
    users: 1,
    platforms: ["web", "blockchain"],
  },
  {
    name: "Yumi's Intimate Abode",
    tag: "Hospitality",
    blurb:
      "Direct-booking stay in Cebu IT Park: availability, check-in, and local payments.",
    href: "/products/yumis-intimate-abode",
    image: "/products/yumis-logo.png",
    platforms: ["ios", "android", "web"],
  },
  {
    name: "X Court Cebu",
    tag: "Sports",
    blurb:
      "Pickleball court booking with local payments, tournaments, and multilingual support.",
    href: "/products/x-court-cebu",
    image: "/products/xcourt-logo.png",
    wideImage: true,
    platforms: ["ios", "android", "web", "ai"],
  },
];

export async function productsWithLiveCounts() {
  const [yumisPlayers, xcourtPlayers] = await Promise.all([
    loadYumisPlayers(),
    loadXCourtPlayers(),
  ]);
  return products.map((product) => {
    if (product.name === "Yumi's Intimate Abode") {
      return { ...product, users: yumisPlayers };
    }
    if (product.name === "X Court Cebu") {
      return { ...product, users: xcourtPlayers };
    }
    return product;
  });
}
