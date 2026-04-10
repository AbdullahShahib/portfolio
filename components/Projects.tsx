"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Project Alpha",
    description: "High-end abstract web design mockup",
    image: "/projects/1.png",
    tags: ["React", "WebGL", "Framer"],
  },
  {
    title: "Project Beta",
    description: "Glassmorphism UI elements with neon glow",
    image: "/projects/2.png",
    tags: ["Next.js", "Tailwind", "GSAP"],
  },
  {
    title: "Project Gamma",
    description: "Futuristic fintech dashboard interface",
    image: "/projects/3.png",
    tags: ["TypeScript", "D3.js", "Canvas"],
  },
];

export default function Projects() {
  return (
    <section className="relative z-10 bg-[#121212] py-24 px-4 md:px-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Selected Work</h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative flex flex-col rounded-2xl bg-white/5 border border-white/10 p-4 transition-all hover:bg-white/10 backdrop-blur-md overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-800">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="mt-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <div className="rounded-full bg-white/10 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-neutral-400 text-sm mb-6 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium px-2 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                            {tag}
                        </span>
                    ))}
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-purple-500/10 via-transparent to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
