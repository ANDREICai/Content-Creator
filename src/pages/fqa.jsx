import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "What will I learn on the free training?",
    a: "You’ll discover the exact freedom framework to escape the system, build sovereign income online, and create a business that funds your independence.",
  },
  {
    q: "Who is this for?",
    a: "Creators, entrepreneurs, and freedom-seekers who refuse to settle for a 9–5 script and are ready to build a business that gives them control of their time, money, and future.",
  },
  {
    q: "Is this really free?",
    a: "Yes. The training is 100% free. We give away massive value upfront to help you break out of the system — and if you want to go deeper, you’ll have the chance to join us inside The Red Network.",
  },
  {
    q: "Do I need experience?",
    a: "No. Whether you’re starting from scratch or already making money online, you’ll learn the exact steps to build, scale, and protect your freedom business.",
  },
  {
    q: "What makes this different?",
    a: "Most trainings keep you trapped in complexity or dependence. The Red Network is about sovereignty — giving you the tools, systems, and strategies to stand on your own and thrive outside the old model.",
  },
];

export default function FAQ() {
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: 30, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
          willChange: "transform, opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <section className="py-20 bg-gray-200 text-black">
      <div className="max-w-4xl mx-auto px-6">
        <h2
          ref={(el) => (itemsRef.current[0] = el)}
          className="text-3xl sm:text-4xl font-bold mb-10 text-center"
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <div
              key={i}
              ref={(el) => (itemsRef.current[i + 1] = el)}
              className="border-b pb-4"
            >
              <p className="font-semibold mb-2">{f.q}</p>
              <p className="text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
