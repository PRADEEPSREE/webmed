import React, { useEffect, useRef, useState } from "react";

const IMAGES = [
  "https://img.freepik.com/free-photo/cyberpunk-urban-scenery_23-2150712488.jpg",
  "https://img.freepik.com/free-photo/cyberpunk-cityscape_23-2151954714.jpg",
  "https://img.freepik.com/free-photo/cyberpunk-city-street-night-with-neon-lights-futuristic-aesthetic_23-2151488768.jpg",
  "https://img.freepik.com/free-photo/cyberpunk-city-street-night-with-neon-lights-futuristic-aesthetic_23-2151488731.jpg",
];

const TITLES = ["WEB DEVELOPMENT", "MOBILE APPLICATION", "SEO", "DESKTOP APPLICATION"];
const DESCRIPTIONS = [
  "We create fully responsive and modern websites tailored to your business. Our web development services focus on performance, accessibility, and cutting-edge designs that engage your audience and drive results.",
  "Our mobile applications are crafted for both iOS and Android, ensuring seamless performance, intuitive UI, and robust functionality that delights users and boosts engagement.",
  "With our SEO services, your website will rank higher on search engines. We optimize content, improve technical structure, and implement strategies that increase visibility and attract organic traffic.",
  "We build robust desktop applications for productivity and efficiency. Our solutions are optimized for performance, reliability, and user experience, supporting your business goals effectively.",
];
 

export default function Services(): JSX.Element {
  const [index, setIndex] = useState<number>(0);
  const autoplayRef = useRef<number | null>(null);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  function startAutoplay() {
    stopAutoplay();
    autoplayRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, 5000);
  }

  function stopAutoplay() {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }

  function next() {
    setIndex((i) => (i + 1) % IMAGES.length);
  }

  function prev() {
    setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  }

  return (
    <section className="relative w-screen h-screen overflow-hidden font-orbitron bg-gradient-to-br from-[#06133f] via-[#0a1e6b] to-[#030b30]">
      <div className="relative w-full h-full z-5 perspective-1000">
        {IMAGES.map((src, i) => {
          const active = i === index;
          return (
            <figure
              key={i}
              aria-hidden={!active}
              className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(.2,.9,.2,1)]`}
              style={{
                transform: active ? "scale(1) rotateX(0deg)" : "scale(0.8) rotateX(-45deg)",
                opacity: active ? 1 : 0,
                zIndex: active ? 30 : 5,
                filter: active
                  ? "contrast(1.2) brightness(1.05) saturate(1.3)"
                  : "contrast(.8) brightness(.6) saturate(.6)",
              }}
            >
              {/* Image container */}
              <div
                className="absolute right-12 top-20 w-[35rem] h-[35rem] max-w-[70vw] max-h-[70vh] rounded-tr-[5rem] rounded-br-[0rem] rounded-bl-[5rem] rounded-tl-[0rem] border-[5px] border-white/50 shadow-[0.3rem_0.3rem_0.5rem_rgba(255,255,255,0.5)] overflow-hidden"
                onMouseEnter={stopAutoplay}
                onMouseLeave={startAutoplay}
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000"
                  style={{ backgroundImage: `url(${src})` }}
                />
              </div>

              {/* Title box */}
              <div className="absolute top-8 left-8">
  <h2 className="text-cyan-300 font-black uppercase tracking-widest text-4xl md:text-6xl drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">
    {TITLES[i]}
  </h2>
</div>


              {/* Description box */}
              <div className="absolute top-28 left-8 bg-white/10 backdrop-blur-md p-4 rounded-lg max-w-lg">
                <p className="text-white/80 text-sm md:text-base">{DESCRIPTIONS[i]}</p>
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
