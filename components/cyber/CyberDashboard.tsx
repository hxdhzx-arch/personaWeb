import type { MockData } from "@/lib/types";
import type { Lang } from "@/lib/i18n";
import { ProfileProvider } from "./profile-context";
import { MobileApp } from "./mobile/MobileApp";
import { DesktopApp } from "./desktop/DesktopApp";

// Single responsive entry. Both shells render and CSS picks one at the `xl`
// breakpoint. The site's saved theme is applied to <html> on load (visitors
// see the owner's chosen theme); defaultLang seeds the initial language.
export function CyberDashboard({
  data,
  theme = "cyber",
  defaultLang = "en",
}: {
  data: MockData;
  theme?: "cyber" | "warm";
  defaultLang?: Lang;
}) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.setAttribute('data-theme',${JSON.stringify(theme)})`,
        }}
      />
      <ProfileProvider data={data}>
        <div className="xl:hidden">
          <MobileApp initialLang={defaultLang} />
        </div>
        <div className="hidden xl:block">
          <DesktopApp initialLang={defaultLang} />
        </div>
      </ProfileProvider>
    </>
  );
}
