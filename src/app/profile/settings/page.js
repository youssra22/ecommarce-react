import { faGear } from "@fortawesome/free-solid-svg-icons";
import PasswordForm from "@/components/profile/PasswordForm";
import PageHeader from "@/components/ui/PageHeader";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireUser("/profile/settings");

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="Settings"
        subtitle="Change your password"
        icon={faGear}
        parents={[{ href: "/profile", label: "My Account" }]}
      />
      <div className="container mx-auto px-4 py-8">
        <section className="mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-5 text-lg font-bold">Password</h2>
          <PasswordForm />
        </section>
      </div>
    </div>
  );
}
