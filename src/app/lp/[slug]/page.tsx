import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { getLanding, landings } from "@/lib/landing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanding(slug);
  if (!l) return {};
  return {
    ...pageMetadata({ title: l.metaTitle, description: l.metaDescription, path: `/lp/${l.slug}` }),
    // Ad traffic only: keeps these near-duplicates of the service pages out of
    // organic search. Google Ads can still crawl and approve them.
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const l = getLanding(slug);
  if (!l) notFound();
  return <LandingPage landing={l} />;
}
