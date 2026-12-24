"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PricingTable } from "@/components/PricingTable";
import { ToolsWorkbench } from "@/components/ToolsWorkbench";
import { IntegrationSection } from "@/components/IntegrationSection";
import { ContactSection } from "@/components/ContactSection";
import { ContactModal } from "@/components/ContactModal";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [requestedModel, setRequestedModel] = useState<string | undefined>(undefined);

  const handleOpenContact = (modelName?: string) => {
    setRequestedModel(modelName);
    setContactOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-zinc-100">
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1">
        <Hero onOpenContact={handleOpenContact} />
        <PricingTable onRequestModel={handleOpenContact} />
        <ToolsWorkbench />
        <IntegrationSection />
        <ContactSection />
      </main>

      <Footer />

      <ContactModal
        open={contactOpen}
        initialModel={requestedModel}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
