import { OnboardingWizard } from "@/components/features/onboarding/onboarding-wizard";

export const metadata = { title: "Set Up Your Path" };

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <OnboardingWizard />
    </div>
  );
}
