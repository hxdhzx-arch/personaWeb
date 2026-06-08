import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = { title: "Sign in · personaWeb" };

export default function SignInPage() {
  return <AuthForm mode="signin" />;
}
