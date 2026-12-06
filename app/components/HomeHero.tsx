"use client";

import { useEffect, useState } from "react";
import AlphaVideo from "./AlphaVideo";

type Variant = "desktop" | "tablet" | "phone";

const VARIANTS: Record<
  Variant,
  {
    base: string;
    width: number;
    height: number;
    cropTop: number;
    cropBottom: number;
    reserve: string;
  }
> = {
  desktop: {
    base: "/home-hero/desktop",
    width: 1920,
    height: 1080,
    cropTop: 0.159,
    cropBottom: 0.171,
    reserve: "11rem",
  },
  tablet: {
    base: "/home-hero/tablet",
    width: 1040,
    height: 1220,
    cropTop: 0.19,
    cropBottom: 0.189,
    reserve: "12rem",
  },
  phone: {
    base: "/home-hero/phone",
    width: 1080,
    height: 1920,
    cropTop: 0.161,
    cropBottom: 0.124,
    reserve: "13rem",
  },
};

function detectVariant(): Variant {
  const width = window.innerWidth;
  const portrait = window.matchMedia("(orientation: portrait)").matches;
  if (width < 800) return "phone";
  if (width < 1280 && portrait) return "tablet";
  return "desktop";
}

export default function HomeHero() {
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    const apply = () => setVariant(detectVariant());
    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    return () => {
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
    };
  }, []);

  return (
    <>
      <div className="hidden w-full justify-center md:landscape:flex lg:flex">
        <HeroFrame variant="desktop" active={variant === "desktop"} />
      </div>
      <div className="hidden w-full justify-center md:max-lg:portrait:flex">
        <HeroFrame variant="tablet" active={variant === "tablet"} />
      </div>
      <div className="flex w-full justify-center md:hidden">
        <HeroFrame variant="phone" active={variant === "phone"} />
      </div>
    </>
  );
}

function HeroFrame({ variant, active }: { variant: Variant; active: boolean }) {
  const { base, width, height, cropTop, cropBottom, reserve } =
    VARIANTS[variant];
  const visible = 1 - cropTop - cropBottom;
  const mediaStyle = {
    top: `${-((cropTop / visible) * 100).toFixed(3)}%`,
    height: `${(100 / visible).toFixed(3)}%`,
  };

  return (
    <div
      className="flex w-full max-w-[1400px] items-center justify-center"
      style={{ maxHeight: `calc(100svh - ${reserve})` }}>
      <div
        className="relative w-full shrink-0"
        style={{ aspectRatio: `${width} / ${height * visible}` }}>
        {active ? (
          <AlphaVideo
            base={base}
            className="pointer-events-none absolute left-0 w-full max-w-none"
            style={mediaStyle}
          />
        ) : null}
      </div>
    </div>
  );
}
