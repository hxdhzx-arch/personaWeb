import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = { title: "Make your page · personaWeb" };

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
