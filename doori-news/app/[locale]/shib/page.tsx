import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/lib/regions";
import SectionPage, { sectionMeta } from "@/components/SectionPage";

// /{locale}/shib/ — shib 전용 섹션 (내용은 components/SectionPage.tsx)
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return sectionMeta(locale, "shib");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SectionPage locale={locale} section="shib" />;
}
