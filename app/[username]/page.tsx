import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CyberDashboard } from "@/components/cyber/CyberDashboard";
import { OwnerBar } from "@/components/site/OwnerBar";
import { PrivatePlaceholder } from "@/components/site/PrivatePlaceholder";
import { getSite } from "@/lib/get-profile";
import { getCurrentUser } from "@/lib/auth";
import { tx } from "@/lib/i18n";

// Public persona site at /@username (the "@" is part of the path segment value;
// static routes like /preview take precedence over this dynamic segment).
export const dynamic = "force-dynamic";

function handleFrom(raw: string): string {
  return decodeURIComponent(raw).replace(/^@/, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const handle = handleFrom(username);
  const site = await getSite(handle);
  if (!site) return { title: "Not found · personaWeb" };

  const title = `${site.data.profile.name} · personaWeb`;
  const description = tx(site.data.profile.bio, site.defaultLang);
  const url = `/@${handle}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "profile" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function UserSitePage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { username } = await params;
  const { preview } = await searchParams;
  const handle = handleFrom(username);

  const site = await getSite(handle);
  if (!site) notFound();

  const me = await getCurrentUser();
  const isOwner = me?.username === handle;

  // Visitors can't see an unpublished site; the owner always can.
  if (!site.published && !isOwner) {
    return <PrivatePlaceholder username={handle} />;
  }

  const showOwnerBar = isOwner && preview !== "1";

  return (
    <>
      <CyberDashboard data={site.data} theme={site.theme} defaultLang={site.defaultLang} />
      {showOwnerBar && <OwnerBar published={site.published} />}
    </>
  );
}
