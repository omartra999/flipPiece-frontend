import { draftMode } from "next/headers";
import { client } from "@/lib/sanity.client";
import HeroSection from "@/components/HeroSection";
import PreviewHero from "@/components/preview/PreviewHero";
import { heroQuery } from "@/lib/queries/heroQuery";

export default async function Home() {
  const { isEnabled } = await draftMode();

  const data = await client.fetch(
    heroQuery,
    {},
    isEnabled
      ? {
          perspective: "drafts",
          useCdn: false,
          stega: true,
        }
      : undefined
  );

  if (isEnabled) {
    return <PreviewHero initialData={data} />;
  }

  return <HeroSection data={data} />;
}