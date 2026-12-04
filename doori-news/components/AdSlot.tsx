import Script from "next/script";
import { ADSENSE_CLIENT, AD_LABEL, AD_SLOTS, adOn, type AdPlace } from "@/lib/ads";

// 광고 칸 하나. lib/ads.ts 에서 켜기 전에는 아무것도 그리지 않습니다.
export default function AdSlot({ place, locale }: { place: AdPlace; locale: string }) {
  if (!adOn(place)) return null;
  return (
    <aside className="ad-slot" aria-label={AD_LABEL[locale] ?? "Ad"}>
      <span className="ad-label">{AD_LABEL[locale] ?? "Ad"}</span>
      <ins className="adsbygoogle" style={{ display: "block" }} data-ad-client={ADSENSE_CLIENT} data-ad-slot={AD_SLOTS[place]} data-ad-format="auto" data-full-width-responsive="true" />
      <Script id={`ad-${place}`} strategy="afterInteractive">{`(window.adsbygoogle = window.adsbygoogle || []).push({});`}</Script>
    </aside>
  );
}
