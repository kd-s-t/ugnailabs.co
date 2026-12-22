import { Suspense } from "react";
import { HomePage } from "@/components/home-page";
import { productsWithLiveCounts } from "@/lib/products";

async function HomeWithLiveCounts() {
  const items = await productsWithLiveCounts();
  return <HomePage items={items} />;
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeWithLiveCounts />
    </Suspense>
  );
}
