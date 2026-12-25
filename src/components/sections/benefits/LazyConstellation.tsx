"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { loadPhoneConstellation, loadTabletConstellation } from "@/components/mockups/lazy";
import { asset } from "@/lib/assets";

/**
 * LazyConstellation: mounts the app faithful constellation (its code and its
 * twinkling starfield canvas) only when the device is about 600px from the
 * viewport, zoomed in on three notebooks (`closeup`). `device` picks the
 * tablet's screen or the phone's. The device frame around it already reserves
 * the screen's aspect ratio, so nothing shifts when it arrives. A device that
 * is hidden at this viewport never mounts its render. Without JavaScript a
 * still of the constellation stands in. The starfield pauses itself off screen.
 */

const TabletConstellation = dynamic(loadTabletConstellation, {
  ssr: false,
});
const PhoneConstellation = dynamic(loadPhoneConstellation, {
  ssr: false,
});

const POSTER = {
  tablet: { src: asset("/mockups/constellation-poster.webp"), sizes: "(min-width: 1280px) 800px, 92vw" },
  phone: { src: asset("/mockups/phone-constelacion.webp"), sizes: "88vw" },
} as const;

export default function LazyConstellation({ device = "tablet" }: { device?: "tablet" | "phone" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const Render = device === "tablet" ? TabletConstellation : PhoneConstellation;

  return (
    <div ref={ref} className="absolute inset-0 bg-cosmos-void">
      {near ? <Render active closeup /> : null}
      <noscript>
        <Image
          src={POSTER[device].src}
          alt=""
          fill
          sizes={POSTER[device].sizes}
          className="object-cover object-top"
        />
      </noscript>
    </div>
  );
}
