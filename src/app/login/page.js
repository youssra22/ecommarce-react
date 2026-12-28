import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";
import Alert from "@/components/ui/Alert";
import { getSafePath } from "@/lib/token";

export const metadata = { title: "Sign In" };

const messages = {
  registered: "Your account is ready. Please sign in.",
  reset: "Your password was changed. Please sign in.",
};

export default async function LoginPage({ searchParams }) {
  const { next, message, expired } = await searchParams;

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue your fresh shopping experience"
      footer={{ text: "New to FreshCart?", href: "/signup", linkLabel: "Create an account" }}
    >
      <div className="mb-6 empty:hidden">
        {messages[message] && <Alert type="success">{messages[message]}</Alert>}
        {expired && <Alert>Your session has ended. Please sign in again.</Alert>}
      </div>
      <LoginForm next={getSafePath(next)} />
    </AuthLayout>
  );
}
