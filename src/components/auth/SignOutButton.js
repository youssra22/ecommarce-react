import { signOut } from "@/actions/auth";

export default function SignOutButton({ className, children }) {
  return (
    <form action={signOut}>
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
