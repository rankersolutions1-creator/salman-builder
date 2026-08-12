import PageHeader from "@/components/admin/PageHeader";
import TestimonialsManager from "@/components/admin/TestimonialsManager";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const rows = await db.select().from(testimonials).orderBy(desc(testimonials.sortOrder));
  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Manage customer reviews shown on the homepage."
      />
      <TestimonialsManager initial={rows} />
    </div>
  );
}
