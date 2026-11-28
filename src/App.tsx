import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { Features } from './components/Features';
import { OwnerShowcase } from './components/OwnerShowcase';
import { JobWorkspace } from './components/JobWorkspace';
import { AiStudioHub } from './components/AiStudioHub';
import { GrowthChart } from './components/GrowthChart';
import { DownloadSection } from './components/DownloadSection';
import { PricingCalculator } from './components/PricingCalculator';
import { SocialProof } from './components/SocialProof';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AIGeneratorModal } from './components/AIGeneratorModal';
import { DemoModal } from './components/DemoModal';
import { DownloadModal } from './components/DownloadModal';

export default function App() {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      <Header 
        onOpenAiModal={() => setIsAiModalOpen(true)}
        onOpenDemo={() => setIsDemoModalOpen(true)}
        onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
      />
      <main>
        <Hero 
          onOpenAiModal={() => setIsAiModalOpen(true)}
          onOpenDemo={() => setIsDemoModalOpen(true)}
        />
        <ValueProps />
        <OwnerShowcase />
        <Features />
        <JobWorkspace />
        <AiStudioHub />
        <GrowthChart />
        <DownloadSection />
        <PricingCalculator 
          onOpenDemo={() => setIsDemoModalOpen(true)}
        />
        <SocialProof />
        <FAQ />
      </main>
      <Footer 
        onOpenDemo={() => setIsDemoModalOpen(true)}
      />

      <AIGeneratorModal 
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      <DemoModal 
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />

      <DownloadModal 
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />
    </div>
  );
}
