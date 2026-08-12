import PageHeader from "@/components/admin/PageHeader";
import ServicesManager from "@/components/admin/ServicesManager";
import { db } from "@/db";
import { services } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const rows = await db.select().from(services).orderBy(desc(services.sortOrder));
  return (
    <div>
      <PageHeader
        title="Services"
        description="Add, edit and manage the services shown on the homepage."
      />
      <ServicesManager initial={rows} />
    </div>
  );
}
