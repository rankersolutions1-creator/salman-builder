import PageHeader from "@/components/admin/PageHeader";
import PropertyForm from "@/components/admin/PropertyForm";

export const dynamic = "force-dynamic";

export default function AdminPropertyAddPage() {
  return (
    <div>
      <PageHeader
        title="Add Property"
        description="Create a new property listing."
        actions={
          <a href="/admin/properties" className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy">
            ← Back to Properties
          </a>
        }
      />
      <PropertyForm />
    </div>
  );
}
