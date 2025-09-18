import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BookCallButton from "./bookcallbutton";
const testimonials = [
  {
    name: "Russell Brunson",
    text: "Co-Founder of ClickFunnels, running a $100M+/year empire. A true believer in reclaiming control and building systems of freedom.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Mehdi Syed",
    text: "From broke at 15, stuck in the system… to hitting 6-figures before 18 by applying the freedom strategies we teach inside The Red Network.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Mark Bowness",
    text: "Went from scraping by at $100k/month to breaking his first $100k WEEK after applying the principles of sovereignty and leverage.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Zach Crawford",
    text: "Broke through the ceiling and pulled in $190k in just 30 days. Proof that the right freedom framework shatters limitations.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Mike Barron",
    text: "Founder of Limelight Media. Scaled to $1M+/month after breaking out of the corporate script and aligning with Red Network strategies.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Nathan Lucas",
    text: "7-figure YouTube creator with 400k+ subscribers. Leveraged his platform into a freedom business, not just another job.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Akbar Sheikh",
    text: "7-figure expert and coach. Living proof that when you reject the system and play the sovereignty game, you win big.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Ken Dunn",
    text: "Millionaire investor & founder of Authority Factory. Building businesses that stand outside the crumbling old model.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Paul Lynch",
    text: "Founder of Easy Sketch Pro with 100k+ clients. Scaled past $10M by stepping into the freedom business model.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Dan Lok",
    text: "3M+ YouTube subscribers and global entrepreneur. Harnessed the Red Network philosophy to expand his reach and sovereignty.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Jeremy Miner",
    text: "International sales trainer & CEO. Proves that by mastering high-income skills and rejecting the 9–5 path, freedom is within reach.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Scott Weddell",
    text: "Built Australia’s fastest-growing digital education company, hitting $250k/month while staying independent of the system.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Marco Robinson",
    text: "Knighted entrepreneur & Netflix producer. Now scaling experts into 7–9 figure businesses through freedom-driven strategies.",
    photo: "/default.jpg",
    stars: 5,
  },
  {
    name: "Zee Adam",
    text: "From working retail at T.J. Maxx to multiple 6-figures and a 2CC Award — a living example of escaping the system for sovereignty.",
    photo: "/default.jpg",
    stars: 5,
  },
];


function TestimonialCard({ review }) {
  return (
    <motion.div
      className="bg-white flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-[400px] xl:w-[450px] p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg flex flex-col justify-between min-h-[220px]"
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex flex-col items-center">
        <img
          src={review.photo}
          alt={review.name}
          className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-full mb-3"
        />
        <p className="text-yellow-500 mb-1 sm:mb-2">{'★'.repeat(review.stars)}</p>
        <p className="text-gray-700 text-sm sm:text-base md:text-lg text-center leading-relaxed mb-2">
          "{review.text}"
        </p>
        <p className="font-semibold text-red-400 text-sm sm:text-base md:text-lg">- {review.name}</p>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

  const repeated = Array(3).fill(testimonials).flat();

  return (
    <div ref={ref} className="relative w-full">
      <section className="w-full flex flex-col items-center text-center overflow-hidden py-20 bg-gray-200 select-none">
        <div className="max-w-6xl mx-auto text-center mb-10 px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-black">
            Success Stories
          </h2>
          <div
            className="w-full h-1 mx-auto"
            style={{
              background:
                "linear-gradient(to right, transparent, black, red, black, transparent)",
            }}
          />
        </div>

        {/* Desktop Scroll */}
        <motion.div
          className="hidden md:flex gap-6 lg:gap-8 mb-10"
          style={{ x: x1 }}
        >
          {repeated.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} review={t} />
          ))}
        </motion.div>
        <motion.div
          className="hidden md:flex gap-6 lg:gap-8"
          style={{ x: x2 }}
        >
          {repeated.map((t, i) => (
            <TestimonialCard key={`row2-${i}`} review={t} />
          ))}
        </motion.div>

        {/* Mobile Auto Scroll */}
        <div className="flex md:hidden overflow-hidden w-full">
          <motion.div
            className="flex gap-4 sm:gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {repeated.map((t, i) => (
              <TestimonialCard key={`mobile-${i}`} review={t} />
            ))}
          </motion.div>
        </div>

        <div className="mt-12">
          <BookCallButton />
        </div>
      </section>
    </div>
  );
}

