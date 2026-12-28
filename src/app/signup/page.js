import AuthLayout from "@/components/auth/AuthLayout";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = { title: "Create Account" };

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Start your fresh journey with us today"
      footer={{ text: "Already have an account?", href: "/login", linkLabel: "Sign In" }}
    >
      <SignupForm />
    </AuthLayout>
  );
}
