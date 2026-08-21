import { LoginForm } from "@/components/features/auth/login-form";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata = { title: "Sign In" };

export default function LoginPage() {
  return <LoginForm demoMode={!isSupabaseConfigured()} />;
}
