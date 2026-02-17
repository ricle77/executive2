"use client";

import Script from "next/script";

export default function WeglotInitialization() {
  return (
    <Script
      src="https://cdn.weglot.com/weglot.min.js"
      strategy="lazyOnload"
      onLoad={() => {
        try {
          // @ts-expect-error
          Weglot.initialize({ api_key: process.env.NEXT_PUBLIC_WEGLOT_API_KEY });
        } catch (error) {
          console.error("Weglot initialization failed:", error);
        }
      }}
    />
  );
}
