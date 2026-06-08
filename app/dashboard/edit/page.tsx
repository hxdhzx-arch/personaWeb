import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getSiteByUserId } from "@/lib/db/sites";
import { SiteEditor } from "@/components/editor/SiteEditor";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit your page · personaWeb" };

export default async function EditPage() {
  const user = await requireUser();
  const site = await getSiteByUserId(user.id);
  if (!site) redirect("/dashboard");

  return (
    <SiteEditor
      username={user.username}
      initial={{
        data: site.data,
        theme: site.theme ?? "cyber",
        defaultLang: site.defaultLang ?? "en",
        published: site.published ?? true,
      }}
    />
  );
}
