import React from 'react';
import { motion } from 'framer-motion';

interface BeforeAfterSliderProps {
    baseImage: string;
    altText: string;
    className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ baseImage, altText, className }) => {
    return (
        <div className={`relative overflow-hidden ${className}`}>
            {/* Base Image (Natural / Before) */}
            <img
                src={baseImage}
                alt={altText}
                className="w-full h-full object-cover"
            />

            {/* Analysis Image (Filter / After) - Animated Mask */}
            <motion.div
                className="absolute inset-0 z-10"
                animate={{
                    clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 100% 0% 0%)"]
                }}
                transition={{
                    duration: 4,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 1
                }}
            >
                <img
                    src={baseImage}
                    alt={`${altText} Analysis`}
                    className="w-full h-full object-cover filter contrast-125 brightness-75 sepia-[.5] hue-rotate-[190deg] saturate-[2]"
                    style={{
                        // Custom "UV Scan" look: Blue-ish, high contrast
                        // Backup standard filter in className, but this inline style ensures safety if custom class rules fail
                        filter: "contrast(1.2) brightness(0.8) sepia(1) hue-rotate(180deg) saturate(3)"
                    }}
                />

                {/* Leading Scan Line */}
                <div className="absolute top-0 bottom-0 right-0 w-1 bg-white/80 shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
            </motion.div>

            {/* Labels */}
            <div className="absolute bottom-4 left-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="text-xs font-medium text-white tracking-wider uppercase">Natural</span>
            </div>
            <div className="absolute top-4 right-4 z-20 bg-clinic-teal/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="text-xs font-medium text-white tracking-wider uppercase">UV Analysis</span>
            </div>
        </div>
    );
};
