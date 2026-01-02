import React, { useRef, useEffect, useState, useCallback } from "react";

// ---- Update these imports to match exact filenames in src/assets/brands
import CasioLogo from "../../../assets/brands/casio.png";
import AmazonLogo from "../../../assets/brands/amazon.png";
import MoonstarLogo from "../../../assets/brands/moonstar.png";
import StrPlusLogo from "../../../assets/brands/start.png";
import StartpeopleLogo from "../../../assets/brands/start-people 1.png"; // use exact filename
import RandstadLogo from "../../../assets/brands/randstad.png";
import AcmeCorpLogo from "../../../assets/brands/amazon_vector.png";
import {motion} from 'framer-motion';

// logos array
const logos = [
  { name: "Casio", src: CasioLogo },
  { name: "Amazon", src: AmazonLogo },
  { name: "Moonstar", src: MoonstarLogo },
  { name: "STR+", src: StrPlusLogo },
  { name: "Startpeople", src: StartpeopleLogo },
  { name: "Randstad", src: RandstadLogo },
  { name: "Acme Corp", src: AcmeCorpLogo },
];

const GAP = 95; // px gap between logos
const VISIBLE_COUNT = 6; // number of logos visible at a time
const SPEED_PX_PER_SEC = 60; // sliding speed in pixels per second (tweakable)

export default function BrandLogo() {
  return (
    <div className="text-accent flex items-center justify-center p-4">
      <LogoSlider />
    </div>
  );
}

function LogoSlider() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const posRef = useRef(0); // how many pixels we've scrolled (0..halfTrack)
  const [itemWidth, setItemWidth] = useState(100); // px
  const [isPaused, setIsPaused] = useState(false);

  // Prepare duplicated list for seamless looping
  const logoSet = [...logos, ...logos];

  // Calculate itemWidth so 6 logos + 5 gaps fit exactly in container width
  const calculateItemWidth = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerWidth = container.clientWidth;
    // total gap width between 6 items = (VISIBLE_COUNT - 1) * GAP
    const totalGaps = (VISIBLE_COUNT - 1) * GAP;
    const widthForItems = Math.max(containerWidth - totalGaps, 0);
    const computedItemWidth = Math.floor(widthForItems / VISIBLE_COUNT);
    setItemWidth(computedItemWidth);
    // reset position to avoid visual jump on resize
    posRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(0px)`;
    }
  }, []);

  useEffect(() => {
    calculateItemWidth();
    window.addEventListener("resize", calculateItemWidth);
    return () => window.removeEventListener("resize", calculateItemWidth);
  }, [calculateItemWidth]);

  // Animation loop
  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    // We'll measure the full track scroll width (duplicated), and half of it is one cycle.
    const tick = (time) => {
      if (isPaused) {
        lastTimeRef.current = time;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (lastTimeRef.current == null) lastTimeRef.current = time;
      const dt = (time - lastTimeRef.current) / 1000; // seconds
      lastTimeRef.current = time;

      // speed px per second
      const delta = SPEED_PX_PER_SEC * dt;
      posRef.current += delta;

      // track.scrollWidth is width of duplicated track, halfTrack = one full set width
      const totalWidth = track.scrollWidth;
      const halfWidth = totalWidth / 2;

      // When we've scrolled >= halfWidth, loop back (seamless because list is duplicated)
      if (posRef.current >= halfWidth) {
        posRef.current = posRef.current - halfWidth;
      }

      // Apply transform
      track.style.transform = `translateX(${-Math.round(posRef.current)}px)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTimeRef.current = null;
    };
  }, [isPaused, itemWidth]); // restart if itemWidth changes

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => {
    // reset lastTimeRef to avoid large dt jump
    lastTimeRef.current = null;
    setIsPaused(false);
  };

  // small inline SVG placeholder (if a logo image fails to load)
  const placeholderDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='60'><rect width='100%' height='100%' fill='#f3f4f6' /><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#9ca3af' font-family='Arial' font-size='14'>logo</text></svg>`
  )}`;

  return (
    <div className=" py-8 w-full mx-auto">

       <div className="text-center mb-16">
         
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-secondary mt-2"
          >
            We've helped thousands of sales teams
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </div>
     
       

      <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden"
        aria-hidden={false}
      >
        {/* Track: duplicated logos inside a flex row with gap */}
        {/* We set trackRef width: auto (max-content) so scrollWidth is correct */}
        <div
          ref={trackRef}
          className="flex items-center"
          style={{
            gap: `${GAP}px`,
            // ensure the track has height to prevent collapse
            alignItems: "center",
            // no wrapping
            whiteSpace: "nowrap",
            // transition not used; we move via transform for smooth continuous animation
          }}
        >
          {logoSet.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center"
              style={{
                width: `${itemWidth}px`,
                height: `${Math.round(itemWidth * 0.33)}px`, // keep a nice logo aspect (tweakable)
                // center logos
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                className="w-full h-full p-1"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title={logo.name}
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  onError={(e) => {
                    console.warn(`BrandLogo: failed to load image for ${logo.name} ->`, logo.src);
                    e.currentTarget.src = placeholderDataUrl;
                    e.currentTarget.onerror = null;
                  }}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
