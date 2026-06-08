import type { Localized } from "./i18n";
import type { WorkCategory } from "./types";

// UI chrome strings (labels, eyebrows, buttons, section titles) kept separate
// from persona data in mock-profile.ts. Ported from the desktop STR object;
// the mobile shell uses the same keys (English only at P0).

export const UI = {
  brand: "personaWeb",

  nav: {
    dashboard: { en: "Dashboard", cn: "状态面板" },
    persona: { en: "Persona", cn: "人格档案" },
    works: { en: "Works", cn: "作品项目" },
    connect: { en: "Connect", cn: "联系链接" },
  } satisfies Record<string, Localized>,

  // mobile bottom tab labels (English only in the prototype)
  tabs: {
    home: "Home",
    works: "Works",
    profile: "You",
    connect: "Connect",
  },

  cover: {
    eyebrow: { en: "welcome to my corner of the net", cn: "欢迎来到我的网络小角落" },
    enter: { en: "step inside", cn: "进来看看" },
    online: { en: "online", cn: "在线" },
    foot: {
      en: ["est. 2019", "made with chaos", "v3.0"],
      cn: ["建于 2019", "用混乱制作", "桌面版 v3.0"],
    },
  },

  top: {
    dashboard: { t: { en: "Hey, I'm Mika", cn: "嗨，我是米卡" }, s: { en: "thursday · 23:14 · taipei", cn: "周四 · 23:14 · 台北" } },
    persona: { t: { en: "Persona", cn: "人格档案" }, s: { en: "the human behind the cats", cn: "赛博猫背后的那个人" } },
    works: { t: { en: "Works", cn: "作品项目" }, s: { en: "pick your poison", cn: "随便挑一个看看" } },
    connect: { t: { en: "Let's connect", cn: "一起联系吧" }, s: { en: "find me across the net", cn: "在网上的各个角落找到我" } },
  },

  share: { en: "Share", cn: "分享" },
  shareDone: { en: "link copied ✦", cn: "链接已复制 ✦" },

  id: {
    menu: { en: "MENU", cn: "导航" },
    here: { en: "YOU ARE HERE", cn: "当前位置" },
  },

  dash: {
    vibe: { en: "TODAY'S VIBE", cn: "今日状态" },
    currently: { en: "CURRENTLY", cn: "正在进行" },
    nowPlaying: { en: "NOW PLAYING", cn: "正在播放" },
    latest: { en: "LATEST DROP", cn: "最新作品" },
    visitors: { en: "VISITORS", cn: "访客" },
    note: { en: "FROM THE BRAIN", cn: "脑内碎碎念" },
    toolbox: { en: "THE TOOLBOX", cn: "我的工具箱" },
    whatsNew: { en: "what's new", cn: "有什么新动态" },
  },

  right: {
    commission: { en: "COMMISSIONS OPEN", cn: "接稿中" },
    cta: { en: "start a request", cn: "发起约稿" },
    links: { en: "LINKS", cn: "链接" },
    activity: { en: "LIVE ACTIVITY", cn: "实时动态" },
  },

  works: {
    filters: { en: ["All", "Art", "Design", "Code"], cn: ["全部", "插画", "设计", "代码"] },
    count: { en: "pieces", cn: "件作品" },
    view: { en: "view full project", cn: "查看完整项目" },
    likes: { en: "likes", cn: "喜欢" },
    views: { en: "views", cn: "浏览" },
  },

  persona: {
    vibeTitle: { en: "the vibe", cn: "我的标签" },
    nowTitle: { en: "currently", cn: "正在" },
    skillsTitle: { en: "what i'm good at", cn: "我擅长什么" },
    toolsTitle: { en: "the toolbox", cn: "工具箱" },
    playing: { en: "PLAYING", cn: "在玩" },
    listening: { en: "LISTENING", cn: "在听" },
    based: { en: "BASED IN", cn: "坐标" },
    stats: {
      followers: { en: "followers", cn: "粉丝" },
      works: { en: "works", cn: "作品" },
      since: { en: "since", cn: "起始" },
    },
    commission: { en: "Commission me ✦", cn: "约稿 ✦" },
    commissionSub: { en: "slots open · from $80", cn: "名额开放 · 起价 $80" },
  },

  connect: {
    banner: { en: "COMMISSIONS OPEN", cn: "接稿中" },
    copy: { en: "copy hey@mika.exe", cn: "复制 hey@mika.exe" },
    copied: { en: "copied! ✦", cn: "已复制 ✦" },
    beforeYouGo: { en: "before you go ✦", cn: "临走之前 ✦" },
    guestTitle: { en: "sign the guestbook", cn: "留个言吧" },
    guestSub: { en: "leave a hello — the wall updates live", cn: "打个招呼 — 留言墙会实时更新" },
    guestPh: { en: "say something nice…", cn: "说点好听的…" },
    foot: { en: "made by Mika", cn: "由 米卡 制作" },
    hi: { en: "find me across the net or just say hi 👋", cn: "在网上的各个角落找到我，或者打个招呼 👋" },
  },
} as const;

export const CATEGORY_LABEL: Record<WorkCategory, Localized> = {
  Art: { en: "Art", cn: "插画" },
  Design: { en: "Design", cn: "设计" },
  Code: { en: "Code", cn: "代码" },
};

export const CATEGORY_FILTER_KEYS: ("All" | WorkCategory)[] = ["All", "Art", "Design", "Code"];
