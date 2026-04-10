"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Section 1: 0% scroll (fades out early)
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  // Section 2: 30% scroll
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);

  // Section 3: 60% scroll
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.9], [100, -100]);

  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[500vh] w-full">
      {/* Container for sticky positioning so we can center the actual text on screen */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Section 1 */}
        <motion.div
           style={{ opacity: opacity1, y: y1 }}
           className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            My Name.
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-neutral-300 font-light">
            Creative Developer.
          </p>
        </motion.div>

        {/* Section 2 */}
        <motion.div
           style={{ opacity: opacity2, y: y2 }}
           className="absolute inset-0 flex flex-col items-start justify-center text-left px-8 md:px-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-2xl leading-tight">
            I build digital <span className="text-emerald-400">experiences.</span>
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div
           style={{ opacity: opacity3, y: y3 }}
           className="absolute inset-0 flex flex-col items-end justify-center text-right px-8 md:px-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-2xl leading-tight">
            Bridging <span className="text-purple-400">design</span> and <span className="text-blue-400">engineering.</span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
