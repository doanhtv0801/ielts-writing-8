import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { LearningLoop } from "@/components/marketing/learning-loop";
import { BandProgression } from "@/components/marketing/band-progression";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { SiteFooter } from "@/components/marketing/site-footer";
import { isSupabaseConfigured } from "@/lib/env";

export default function LandingPage() {
  const demoMode = !isSupabaseConfigured();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader demoMode={demoMode} />
      <main className="flex-1">
        <Hero demoMode={demoMode} />
        <LearningLoop />
        <BandProgression />
        <FeatureGrid />
      </main>
      <SiteFooter />
    </div>
  );
}
