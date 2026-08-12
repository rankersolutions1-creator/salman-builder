import PageHeader from "@/components/admin/PageHeader";
import SettingsForm from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const s = await getSettings();
  return (
    <div>
      <PageHeader
        title="Website Settings"
        description="Update branding, contact and SEO details. Changes apply instantly."
      />
      <SettingsForm settings={s} />
    </div>
  );
}
