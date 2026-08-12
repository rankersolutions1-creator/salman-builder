import PageHeader from "@/components/admin/PageHeader";
import AboutForm from "@/components/admin/AboutForm";
import { db } from "@/db";
import { about } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminAboutPage() {
  const rows = await db.select().from(about).limit(1);
  const data = rows[0]
    ? {
        intro: rows[0].intro,
        mission: rows[0].mission,
        vision: rows[0].vision,
        experience: rows[0].experience,
        services: Array.isArray(rows[0].services) ? (rows[0].services as string[]) : [],
        whyChooseUs: Array.isArray(rows[0].whyChooseUs) ? (rows[0].whyChooseUs as string[]) : [],
        image: rows[0].image,
      }
    : null;

  return (
    <div>
      <PageHeader
        title="About Page Management"
        description="Manage the content shown on the About Us page."
      />
      <AboutForm data={data} />
    </div>
  );
}
