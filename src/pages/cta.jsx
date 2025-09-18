import React, { useEffect, useRef } from 'react';
import gsap from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookCallButton from './bookcallbutton';
gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: 40, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.35, // slightly longer than features for smoothness
          ease: "power2.out",
          willChange: "transform, opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <section className="py-20 bg-gray-200 text-black text-center relative overflow-hidden">
      <div className="relative z-5 max-w-4xl mx-auto px-6 flex flex-col items-center">
        {/* Headline */}
        <h2
          ref={el => itemsRef.current[0] = el}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4"
        >
          Spots Are Limited For <span className="text-red-600">THE RED NETWORK</span>
        </h2>

        {/* Subheadline */}
        <p
          ref={el => itemsRef.current[1] = el}
          className="text-lg sm:text-xl mb-8 max-w-2xl"
        >
          Join entrepreneurs and creators breaking free from the system. Get access to proven frameworks, freedom-driven strategies, and the community that makes it happen.
        </p>

        {/* Benefit List */}
        <ul className="text-left mb-8 space-y-2 sm:space-y-3 max-w-md">
          {[
            "Learn how to scale your brand with freedom-based strategies",
            "Get direct mentorship from successful entrepreneurs",
            "Access a community of like-minded creators breaking free"
          ].map((text, i) => (
            <li
              key={i}
              ref={el => itemsRef.current[i + 2] = el} // next 3 items
              className="flex items-center"
            >
              <span className="text-red-400 mr-2">✔</span>
              {text}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div ref={el => itemsRef.current[5] = el} className="mb-6">
          <BookCallButton />
        </div>

        {/* Social Proof */}
        <p
          ref={el => itemsRef.current[6] = el}
          className="text-gray-600 text-sm sm:text-base max-w-xs"
        >
          Join 500+ creators who have already taken the leap. Limited spots available — act now!
        </p>
      </div>
    </section>
  );
}
