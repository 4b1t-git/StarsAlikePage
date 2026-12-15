"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

/**
 * LazyConstellation: mounts the app faithful ConstellationMockup (its code and
 * its twinkling starfield canvas) only when the device is about 600px from the
 * viewport. The device frame around it already reserves the screen's aspect
 * ratio, so nothing shifts when it arrives. Without JavaScript a still poster
 * of the same render stands in. The starfield pauses itself off screen.
 */

const ConstellationMockup = dynamic(() => import("@/components/ConstellationMockup"), {
  ssr: false,
});

const POSTER_SRC = asset("/mockups/constellation-poster.webp");

export default function LazyConstellation() {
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

  return (
    <div ref={ref} className="absolute inset-0 bg-cosmos-void">
      {near ? <ConstellationMockup active /> : null}
      <noscript>
        <Image
          src={POSTER_SRC}
          alt=""
          fill
          sizes="(min-width: 1280px) 760px, 90vw"
          className="object-cover"
        />
      </noscript>
    </div>
  );
}
