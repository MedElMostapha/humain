import React from 'react';
import { OrganData } from '@/data/organMapping';

interface OceanInfoProps {
    organData: OrganData | null;
}

export default function OceanInfo({ organData }: OceanInfoProps) {
    if (!organData) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center transition-opacity duration-500">
                <h2 className="text-3xl font-light text-cyan-100 tracking-widest uppercase mb-4">
                    Les Profondeurs Intérieures
                </h2>
                <p className="text-cyan-300/60 text-lg font-light italic">
                    Survolez le corps pour révéler l'océan intérieur.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fadeIn">
            <h2 className="text-4xl font-bold text-cyan-50 tracking-widest uppercase mb-2 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                {organData.oceanElement}
            </h2>
            <h3 className="text-xl text-cyan-300 font-medium mb-6 uppercase tracking-wider">
                {organData.name}
            </h3>
            <p className="text-cyan-100 text-xl font-light leading-relaxed max-w-md">
                {organData.description}
            </p>
        </div>
    );
}
