import AuthLayout from "@/components/auth/AuthLayout";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata = { title: "Forgot Password" };

export default function ForgetPasswordPage() {
  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="No worries, we'll send you a reset code"
      footer={{ text: "Remember your password?", href: "/login", linkLabel: "Sign In" }}
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
