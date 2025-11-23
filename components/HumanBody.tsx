import React from 'react';
import Image from 'next/image';

interface HumanBodyProps {
    onHover: (organ: string | null) => void;
}

export default function HumanBody({ onHover }: HumanBodyProps) {
    const handleMouseEnter = (organ: string) => {
        onHover(organ);
    };

    const handleMouseLeave = () => {
        onHover(null);
    };

    // Helper for hotspots to keep code clean
    const Hotspot = ({
        organ,
        className
    }: {
        organ: string;
        className: string;
    }) => (
        <div
            className={`absolute cursor-pointer hover:bg-cyan-400/20 transition-colors duration-300 rounded-full ${className}`}
            onMouseEnter={() => handleMouseEnter(organ)}
            onMouseLeave={handleMouseLeave}
            aria-label={organ}
        />
    );

    return (
        <div className="relative h-[80vh] w-auto aspect-[1/2]">
            <Image
                src="/human-body.png"
                alt="Human Body"
                fill
                className="object-contain drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                priority
            />

            {/* Hotspots - Adjusted based on standard anatomical positions relative to the image container */}

            {/* Brain */}
            <Hotspot
                organ="brain"
                className="top-[5%] left-[42%] w-[16%] h-[10%]"
            />

            {/* Lungs (Left & Right) */}
            <Hotspot
                organ="lungs"
                className="top-[22%] left-[32%] w-[14%] h-[15%]"
            />
            <Hotspot
                organ="lungs"
                className="top-[22%] left-[54%] w-[14%] h-[15%]"
            />

            {/* Heart */}
            <Hotspot
                organ="heart"
                className="top-[26%] left-[46%] w-[10%] h-[8%]"
            />

            {/* Liver */}
            <Hotspot
                organ="liver"
                className="top-[38%] left-[35%] w-[15%] h-[8%]"
            />

            {/* Stomach */}
            <Hotspot
                organ="stomach"
                className="top-[38%] left-[52%] w-[12%] h-[10%]"
            />

            {/* Intestines */}
            <Hotspot
                organ="intestines"
                className="top-[48%] left-[38%] w-[24%] h-[12%]"
            />

            {/* Arms (Left & Right) */}
            <Hotspot
                organ="arms"
                className="top-[22%] left-[18%] w-[12%] h-[35%]"
            />
            <Hotspot
                organ="arms"
                className="top-[22%] left-[70%] w-[12%] h-[35%]"
            />

            {/* Legs (Left & Right) */}
            <Hotspot
                organ="legs"
                className="top-[60%] left-[32%] w-[14%] h-[30%]"
            />
            <Hotspot
                organ="legs"
                className="top-[60%] left-[54%] w-[14%] h-[30%]"
            />

            {/* Feet (Left & Right) */}
            <Hotspot
                organ="feet"
                className="top-[90%] left-[28%] w-[15%] h-[8%]"
            />
            <Hotspot
                organ="feet"
                className="top-[90%] left-[57%] w-[15%] h-[8%]"
            />
        </div>
    );
}
