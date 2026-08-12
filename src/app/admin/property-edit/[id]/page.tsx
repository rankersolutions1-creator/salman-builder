import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import PropertyForm from "@/components/admin/PropertyForm";
import { db } from "@/db";
import { properties, propertyImages } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminPropertyEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pid = Number(id);
  if (!pid) notFound();

  const props = await db.select().from(properties).where(eq(properties.id, pid));
  if (!props.length) notFound();
  const property = props[0];

  const images = await db
    .select()
    .from(propertyImages)
    .where(eq(propertyImages.propertyId, pid))
    .orderBy(asc(propertyImages.sortOrder));

  return (
    <div>
      <PageHeader
        title="Edit Property"
        description={`Editing "${property.name}"`}
        actions={
          <a href="/admin/properties" className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy">
            ← Back to Properties
          </a>
        }
      />
      <PropertyForm property={property} images={images} />
    </div>
  );
}
