"use client";

import Script from "next/script";

export default function WeglotComponent() {
  return (
    <Script
      src="https://cdn.weglot.com/weglot.min.js"
      strategy="lazyOnload"
      onLoad={() => {
        try {
          // @ts-expect-error Nothing actually wrong here
          Weglot.initialize("wg_11475d6dc3595e7c04050673cd9d36380");
        } catch (error: unknown) {
          console.error(error);
        }
      }}
    />
  );
}
