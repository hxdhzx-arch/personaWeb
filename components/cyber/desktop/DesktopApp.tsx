"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { LeftRail, TopBar, RightRail } from "./rails";
import { DashboardCenter } from "./DashboardCenter";
import { WorksCenter } from "./WorksCenter";
import { PersonaCenter } from "./PersonaCenter";
import { ConnectCenter } from "./ConnectCenter";
import { DCover } from "./DCover";

export type DesktopPage = "cover" | "dashboard" | "persona" | "works" | "connect";

export function DesktopApp({ initialLang = "en" }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [page, setPage] = useState<DesktopPage>("cover");

  // Restore after mount to avoid hydration mismatch.
  useEffect(() => {
    const savedLang = localStorage.getItem("mika.lang") as Lang | null;
    const savedPage = localStorage.getItem("mika.dpage") as DesktopPage | null;
    /* eslint-disable react-hooks/set-state-in-effect -- restore persisted lang/page after mount (SSR always renders "cover"/"en", so reconciling here is what avoids a hydration mismatch) */
    if (savedLang) setLang(savedLang);
    if (savedPage) setPage(savedPage);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => { localStorage.setItem("mika.lang", lang); }, [lang]);
  useEffect(() => { localStorage.setItem("mika.dpage", page); }, [page]);

  if (page === "cover") {
    return <DCover lang={lang} setLang={setLang} onEnter={() => setPage("dashboard")} />;
  }

  let body = null;
  if (page === "dashboard") body = <DashboardCenter lang={lang} setPage={setPage} />;
  else if (page === "works") body = <WorksCenter lang={lang} />;
  else if (page === "persona") body = <PersonaCenter lang={lang} />;
  else if (page === "connect") body = <ConnectCenter lang={lang} />;

  return (
    <div className="h-screen w-full overflow-hidden" style={{ background: "var(--color-bg)" }}>
      <div className="mx-auto flex h-full max-w-[1500px] gap-[18px] p-[22px]">
        <LeftRail lang={lang} page={page} setPage={setPage} onLogo={() => setPage("cover")} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar page={page} lang={lang} setLang={setLang} />
          <div key={`${page}-${lang}`} className="no-scrollbar animate-page-in min-h-0 flex-1 overflow-y-auto">
            {body}
          </div>
        </div>
        <RightRail lang={lang} />
      </div>
    </div>
  );
}
