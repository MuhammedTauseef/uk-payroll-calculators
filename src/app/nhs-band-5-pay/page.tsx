import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import NhsBandPage from "@/components/NhsBandPage";
import { NHS_BAND_PAGES } from "@/lib/nhs-band-content";

const content = NHS_BAND_PAGES.find((p) => p.slug === "/nhs-band-5-pay")!;

export const metadata: Metadata = pageMetadata(
  content.slug,
  content.metaTitle,
  content.metaDescription,
);

export default function NhsBand5PayPage() {
  return <NhsBandPage content={content} />;
}
