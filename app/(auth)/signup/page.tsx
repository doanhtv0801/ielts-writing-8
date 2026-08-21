import { SignupForm } from "@/components/features/auth/signup-form";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata = { title: "Sign Up" };

export default function SignupPage() {
  return <SignupForm demoMode={!isSupabaseConfigured()} />;
}
