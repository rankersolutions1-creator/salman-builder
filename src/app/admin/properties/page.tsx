import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import AdminPropertyTable from "@/components/admin/AdminPropertyTable";
import { db } from "@/db";
import { properties } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const props = await db.select().from(properties).orderBy(desc(properties.createdAt));

  return (
    <div>
      <PageHeader
        title="Properties"
        description="Add, edit, delete and manage your property listings."
        actions={
          <Link href="/admin/property-add">
            <span className="btn-gold inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm">
              <i className="fa-solid fa-plus" /> Add Property
            </span>
          </Link>
        }
      />
      <AdminPropertyTable properties={props} />
    </div>
  );
}
