'use client';

import React, { useState } from 'react';
import HumanBody from '@/components/HumanBody';
import OceanInfo from '@/components/OceanInfo';
import { organMapping, OrganData } from '@/data/organMapping';

export default function Home() {
  const [hoveredOrgan, setHoveredOrgan] = useState<string | null>(null);

  const currentOrganData: OrganData | null = hoveredOrgan
    ? organMapping[hoveredOrgan]
    : null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24 bg-gradient-to-b from-slate-900 via-cyan-950 to-slate-900 overflow-hidden">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-cyan-500/30 bg-gradient-to-b from-slate-900/80 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-slate-900/50 lg:p-4 text-cyan-400">
          Connexion Humain & Océan
        </p>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-8 mt-10 md:mt-0">
        {/* Left Side: Human Body */}
        <div className="w-full md:w-1/2 flex justify-center items-center h-[60vh] md:h-[80vh]">
          <HumanBody onHover={setHoveredOrgan} />
        </div>

        {/* Right Side: Ocean Info */}
        <div className="w-full md:w-1/2 h-[30vh] md:h-[60vh] flex items-center justify-center bg-slate-900/30 backdrop-blur-sm rounded-2xl border border-cyan-500/20 shadow-[0_0_50px_rgba(8,145,178,0.1)]">
          <OceanInfo organData={currentOrganData} />
        </div>
      </div>

      <div className="mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-4 lg:text-left">
        {/* Footer content if needed */}
      </div>

      {/* Background Ambient Effects */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </main>
  );
}
