import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookCallButton from "./bookcallbutton";
export default function Hero() {
  const arrowRef = useRef(null);

useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  if (arrowRef.current) {
    gsap.to(arrowRef.current, {
      opacity: 0,
      ease: "power1.out",
      scrollTrigger: {
        trigger: arrowRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
        // scroller: not needed since you're using window
      },
    });
  }
}, []);


  return (
    <section
      className="relative w-full flex flex-col items-center text-center overflow-hidden pt-6 sm:pt-10 pb-16 min-h-screen select-none"
      style={{
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/92 z-10" />

      {/* Logo + line */}
      <div className="relative flex justify-center items-center w-full z-10 mb-6 sm:mb-8">
      <h1 className="relative z-20 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-snug px-4 sm:px-0">
The Red Network    </h1>
        <div
          className="absolute bottom-0 left-0 w-full h-1"
          style={{
            background:
              "linear-gradient(to right, transparent, black, red, black, transparent)",
            transform: "translateY(50%)",
          }}
        />
      </div>

      {/* Heading */}
      <h1 className="relative z-20 text-3xl sm:text-3xl lg:text-5xl font-extrabold text-white leading-snug px-4 sm:px-0">
        Master Brand Scaling That Helped Me Go From 0 to $40k/M
      </h1>
      {/* Hero content */}
      <div className="relative z-20 flex flex-col items-center px-4 mt-6 space-y-6 w-full max-w-[90%] sm:max-w-[900px]">
        {/* Video */}
        <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black/70 flex items-center justify-center max-h-[500px]">
          <span className="text-white text-lg sm:text-2xl md:text-3xl">
            Video Placeholder
          </span>
        </div>

        {/* Button + Info */}
        <div className="w-full flex flex-col items-center justify-center gap-6">
          {/* CTA Button */}
<div className="flex justify-center">
<BookCallButton/>
</div>

          {/* Info Text - Side by Side on Desktop */}
          <div className="hidden sm:flex w-full justify-center items-center px-4">

            <div className="flex items-center justify-center">
              <span className="text-white/90 text-base font-medium mr-2">
                Helped 500+ people
              </span>
              <img
                src="/p1.png"
                alt="People icon"
                className="h-8 w-auto rounded-full"
              />
            </div>
          </div>

          {/* Mobile stacked version */}
          <div className="flex flex-col sm:hidden items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-sm font-medium">
                Helped 25,000+ people
              </span>
              <img
                src="/p1.png"
                alt="People icon"
                className="h-6 w-auto rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={arrowRef}
        className="absolute bottom-2 sm:bottom-1 flex justify-center w-full z-15"
      >
        <div className="w-4 h-4 sm:w-5 sm:h-5 border-b-2 border-r-2 border-white rotate-45 animate-bounce mb-7" />
      </div>
    </section>
  );
}
