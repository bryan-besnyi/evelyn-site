"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { DURATION, EASE } from "@/app/lib/animation-config";
import { useReducedMotionSafe } from "@/app/hooks/useReducedMotionSafe";

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
}

export default function ServiceCard({
  title,
  description,
  icon,
  image,
}: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      className="bg-white rounded-lg shadow-sm border border-stone-200 p-6 transition-shadow"
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              y: -4,
              boxShadow:
                "0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
            }
      }
      transition={{
        duration: DURATION.fast,
        ease: EASE,
      }}
    >
      {image && (
        <div className="relative w-full h-48 mb-4 -mt-6 -mx-6 rounded-t-lg overflow-hidden" style={{ width: 'calc(100% + 3rem)' }}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
      )}
      {icon && !image && (
        <motion.div
          className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center mb-4 text-sage-600"
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          transition={{
            duration: DURATION.fast,
            ease: EASE,
          }}
        >
          {icon}
        </motion.div>
      )}
      <h3 className="font-serif text-xl font-semibold text-stone-800 mb-3">
        {title}
      </h3>
      <p className="text-stone-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
