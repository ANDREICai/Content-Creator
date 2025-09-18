import React, { useEffect, useRef } from 'react';
import gsap from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookCallButton from './bookcallbutton';
gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const cardsRef = useRef([]);

useEffect(() => {
  cardsRef.current.forEach((card) => {
    gsap.fromTo(
      card,
      { y: 40, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.25, // fast for responsive scroll
        ease: "power2.out",
        willChange: "transform, opacity",
        scrollTrigger: {
          trigger: card,
          start: "top 90%", // trigger earlier
          end: "top 60%",
          toggleActions: "play none none none", // play immediately
          // scrub: 0.2, // optional: make it follow scroll smoothly
          markers: false, // remove in production
        },
      }
    );
  });
}, []);
  return (
    <section className="py-20 bg-gray-200 text-black">
      <div className="container mx-auto text-center px-4 max-w-6xl">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 text-center">
          <span className="text-red-600">WHAT'S INSIDE</span>
        </h2>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-16 text-center">
          <span className="text-black">OF THE RED NETWORK?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            ref={(el) => (cardsRef.current[0] = el)}
            title="CURRICULUM"
            image="/curriculum-image.jpg"
            features={[
              "Step-by-step modules to scale your brand",
              "Actionable strategies for immediate results",
              "Proven techniques used to generate $40k/M",
            ]}
          />

          <FeatureCard
            ref={(el) => (cardsRef.current[1] = el)}
            title="COMMUNITY"
            image="/community-image.jpg"
            features={[
              "Exclusive network of 500+ students",
              "Accountability groups and mentorship",
              "Weekly live coaching sessions",
            ]}
          />

          <FeatureCard
            ref={(el) => (cardsRef.current[2] = el)}
            title="1:1 CONSULTING"
            image="/consulting-image.jpg"
            features={[
              "Personalized growth roadmap",
              "Direct feedback on your campaigns",
              "Hands-on guidance for scaling faster",
            ]}
          />
        </div>

        {/* CTA Button */}
        <div className="mt-14 justify-center">
<BookCallButton/>
        </div>
      </div>
    </section>
  );
}

const FeatureCard = React.forwardRef(({ title, image, features, bgGradient }, ref) => {
  return (
    <div
      ref={ref}
      className="group relative w-full h-[28rem] xs:h-[26rem] sm:h-[32rem] transform hover:scale-105 transition-all duration-500 active:scale-105 touch-manipulation select-none max-h-[90vh]"
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-transparent group-hover:border-red-500 group-active:border-red-500 transition-colors duration-500">
        <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient}`}></div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        <div className="relative z-10 flex flex-col justify-end items-center h-full p-6 xs:p-4 sm:p-8 text-white">
          <h3 className="text-3xl xs:text-2xl sm:text-4xl font-black mb-4 tracking-wide text-center">{title}</h3>
        </div>

        <div className="absolute inset-0 flex flex-col justify-start items-center bg-black bg-opacity-95 rounded-3xl opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-500 p-4 xs:p-6 sm:p-8 pt-8 sm:pt-12 text-white overflow-y-auto">
          <h3 className="text-2xl xs:text-xl sm:text-3xl font-black mb-6 sm:mb-8 tracking-wide text-red-400 flex-shrink-0 text-center w-full">{title}</h3>
          <div className="space-y-3 flex-1 w-full">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start justify-center opacity-0 group-hover:opacity-100 group-active:opacity-100 transform translate-y-2 group-hover:translate-y-0 group-active:translate-y-0 transition-all duration-700"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 sm:mr-4"></div>
                <p className="text-white text-center font-medium leading-relaxed text-xs xs:text-sm sm:text-base">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

