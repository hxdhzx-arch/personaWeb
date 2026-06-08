import { notFound } from "next/navigation";
import { CyberDashboard } from "@/components/cyber/CyberDashboard";
import { getSite } from "@/lib/get-profile";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mika Chen · Cyber Dashboard",
};

export default async function CyberDashboardPage() {
  const site = await getSite("mika");
  if (!site) notFound();
  return <CyberDashboard data={site.data} theme={site.theme} defaultLang={site.defaultLang} />;
}
