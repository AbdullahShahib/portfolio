"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 120;

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        // padStart(3, '0') gives 000, 001, ..., 119
        const frameNumber = String(i).padStart(3, "0");
        img.src = `/sequence/frame_${frameNumber}_delay-0.066s.png`;
        loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Set initial frame once loaded
  useEffect(() => {
    if (images.length > 0 && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      const img = images[0];
      img.onload = () => {
        if (ctx && canvasRef.current) {
          // Object fit cover logic
          drawCover(ctx, img, canvasRef.current.width, canvasRef.current.height);
        }
      };
    }
  }, [images]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current || images.length === 0) return;
    
    // Convert scroll 0-1 to frame index 0-119
    // Math.min to prevent out of bounds when scroll is exactly 1
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );

    const ctx = canvasRef.current.getContext("2d");
    const img = images[frameIndex];
    if (ctx && img && img.complete) {
        drawCover(ctx, img, canvasRef.current.width, canvasRef.current.height);
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Redraw current frame
        const frameIndex = Math.min(
           FRAME_COUNT - 1,
           Math.floor(scrollYProgress.get() * FRAME_COUNT)
        );
        const ctx = canvasRef.current.getContext("2d");
        const img = images[frameIndex];
        if (ctx && img && img.complete) {
            drawCover(ctx, img, canvasRef.current.width, canvasRef.current.height);
        }
      }
    };
    handleResize(); // Initial setup
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  // draw cover helper function
  const drawCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) => {
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    let renderW, renderH, x, y;

    if (imgRatio < canvasRatio) {
      renderW = w;
      renderH = w / imgRatio;
      x = 0;
      y = (h - renderH) / 2;
    } else {
      renderW = h * imgRatio;
      renderH = h;
      x = (w - renderW) / 2;
      y = 0;
    }
    // Clear and draw
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, x, y, renderW, renderH);
  };

  return (
    <div className="relative h-[500vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
