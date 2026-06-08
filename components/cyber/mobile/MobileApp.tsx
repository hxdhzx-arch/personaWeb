"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/primitives/icons";
import { UI } from "@/lib/strings";
import type { Lang } from "@/lib/i18n";
import { ThemeToggle } from "../ThemeToggle";
import { CoverScreen } from "./CoverScreen";
import { HomeScreen } from "./HomeScreen";
import { WorksScreen } from "./WorksScreen";
import { ProfileScreen } from "./ProfileScreen";
import { ConnectScreen } from "./ConnectScreen";

export type MobilePage = "cover" | "home" | "works" | "profile" | "connect";

const TABS: { id: MobilePage; label: string; icon: IconName }[] = [
  { id: "home", label: UI.tabs.home, icon: "home" },
  { id: "works", label: UI.tabs.works, icon: "works" },
  { id: "profile", label: UI.tabs.profile, icon: "user" },
  { id: "connect", label: UI.tabs.connect, icon: "link" },
];

function TabBar({ page, setPage }: { page: MobilePage; setPage: (p: MobilePage) => void }) {
  return (
    <nav
      className="fixed bottom-3 left-1/2 z-50 flex h-16 w-[calc(100%-28px)] max-w-[432px] -translate-x-1/2 items-center justify-around px-2"
      style={{
        background: "rgba(16,16,16,.82)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid var(--color-line)",
        borderRadius: 30,
        boxShadow: "0 18px 40px -16px rgba(0,0,0,.8)",
      }}
    >
      {TABS.map((t) => {
        const A = Icon[t.icon];
        const on = page === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setPage(t.id)}
            className="tap flex h-11 items-center gap-[7px] rounded-[22px] transition-all"
            style={{
              padding: on ? "0 16px" : "0 12px",
              background: on ? "#fff" : "transparent",
              color: on ? "#0a0a0a" : "var(--color-txt-dim)",
            }}
          >
            <A width={22} height={22} />
            {on && <span className="text-sm font-semibold whitespace-nowrap">{t.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div
      className="flex gap-[2px] rounded-full p-[3px]"
      style={{ background: "rgba(16,16,16,.9)", border: "1px solid rgba(255,255,255,.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
    >
      {(["cn", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className="tap rounded-full px-[12px] py-[6px] font-bold"
          style={{ fontSize: 12, background: lang === l ? "#fff" : "transparent", color: lang === l ? "#0a0a0a" : "var(--color-txt-dim)" }}
        >
          {l === "cn" ? "中文" : "EN"}
        </button>
      ))}
    </div>
  );
}

export function MobileApp({ initialLang = "en" }: { initialLang?: Lang }) {
  const [page, setPage] = useState<MobilePage>("cover");
  const [lang, setLang] = useState<Lang>(initialLang);
  const hostRef = useRef<HTMLDivElement>(null);

  // Restore saved page/lang after mount (avoids SSR/client hydration mismatch).
  useEffect(() => {
    const savedPage = localStorage.getItem("mika.page") as MobilePage | null;
    const savedLang = localStorage.getItem("mika.lang") as Lang | null;
    /* eslint-disable react-hooks/set-state-in-effect -- restore persisted state after mount (SSR always renders "cover"/"en", so reconciling here is what avoids a hydration mismatch) */
    if (savedPage) setPage(savedPage);
    if (savedLang) setLang(savedLang);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    localStorage.setItem("mika.page", page);
    if (hostRef.current) hostRef.current.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [page]);
  useEffect(() => {
    localStorage.setItem("mika.lang", lang);
  }, [lang]);

  const showChrome = page !== "cover";

  return (
    <div
      ref={hostRef}
      className="relative mx-auto min-h-screen w-full max-w-[460px] overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      <div key={page} className="animate-page-in">
        {page === "cover" && <CoverScreen lang={lang} setLang={setLang} onEnter={() => setPage("home")} />}
        {page === "home" && <HomeScreen lang={lang} setPage={setPage} />}
        {page === "works" && <WorksScreen lang={lang} />}
        {page === "profile" && <ProfileScreen lang={lang} setPage={setPage} />}
        {page === "connect" && <ConnectScreen lang={lang} setPage={setPage} />}
      </div>
      {showChrome && (
        <div className="fixed bottom-[88px] right-4 z-50 flex flex-col items-end gap-2">
          <ThemeToggle variant="glass" />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      )}
      {showChrome && <TabBar page={page} setPage={setPage} />}
    </div>
  );
}
