"use client";

import Script from "next/script";

interface AdSenseUnitProps {
  slot?: string;
  className?: string;
}

export default function AdSenseUnit({
  slot,
  className = "",
}: AdSenseUnitProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  const validClient = /^ca-pub-\d+$/.test(client ?? "");
  const validSlot = /^\d+$/.test(slot?.trim() ?? "");

  if (!validClient || !validSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-10 overflow-hidden rounded-xl border border-(--color-border) bg-(--color-surface) p-4 ${className}`}
    >
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
        onLoad={() => {
          const adsWindow = window as Window & {
            adsbygoogle?: Array<Record<string, unknown>>;
          };
          adsWindow.adsbygoogle = adsWindow.adsbygoogle ?? [];
          adsWindow.adsbygoogle.push({});
        }}
      />
      <ins
        className="adsbygoogle block min-h-[90px] text-center"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
