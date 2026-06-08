import type { MockData } from "./types";

// ─────────────────────────────────────────────────────────────────────────
// Mock persona data — the single source of truth for /preview/cyber-dashboard.
// Every component reads from here via props, so swapping this for a real
// data source (API / DB) later requires no component changes.
// Transcribed from design-reference/claude-design (desktop.jsx is bilingual;
// mobile components.jsx was English-only and inherits the `en` values).
// ─────────────────────────────────────────────────────────────────────────

export const mockData: MockData = {
  email: "hey@mika.exe",

  profile: {
    name: "Mika Chen",
    handle: "@mika.draws",
    avatarSlotId: "mika-face",
    avatarImage: "/uploads/avatar.svg",
    status: { en: "open for commissions", cn: "接稿中" },
    location: { label: { en: "Taipei", cn: "台北" }, tz: "UTC+8" },
    roles: {
      en: "digital illustrator · AI creator · certified game goblin · drawing cyber-cats from a tiny room ✦",
      cn: "数字插画师 · AI 创作者 · 资深游戏迷 · 在小房间里画赛博猫 ✦",
    },
    rolesList: {
      en: ["Illustrator", "AI Artist", "Game Goblin", "Designer"],
      cn: ["插画师", "AI 创作者", "游戏迷", "设计师"],
    },
    bio: {
      en: "21 · drawing cyber-cats & dreamscapes from a tiny room in Taipei. i make AI-assisted art, tiny games and the occasional cursed sticker pack.",
      cn: "21 岁 · 在台北的小房间里画赛博猫和梦境。做 AI 辅助的插画、小游戏，偶尔出一套抽象贴纸包。",
    },
    stats: { followers: "24.8k", works: "132", since: "2019" },
    vibe: { percent: 92, label: { en: "feral but functional", cn: "又菜又爱玩" } },
    est: "est. 2019",
    version: "v3.0",
    tags: [
      { label: { en: "illustrator", cn: "插画师" }, color: "pink" },
      { label: { en: "AI artist", cn: "AI 创作者" }, color: "blue" },
      { label: { en: "gamer", cn: "游戏迷" }, color: "green" },
      { label: { en: "designer", cn: "设计师" }, color: "yellow" },
      { label: { en: "gen z", cn: "00后" }, color: "white" },
      { label: { en: "chaos goblin", cn: "抽象小鬼" }, color: "pink" },
    ],
  },

  currently: {
    title: { en: "Illustrating ✦ Chapter 7 cover", cn: "正在画 ✦ 第 7 章封面" },
    progressPercent: 60,
    playing: { en: "Silksong", cn: "丝之歌" },
    listening: { en: "midnight static", cn: "midnight static" },
    basedIn: { en: "Taipei", cn: "台北" },
  },

  nowPlaying: { track: "NEON DRIFT", artist: "AKIRA — midnight static", albumSlotId: "mika-album", albumImage: "/uploads/album.svg" },

  latestDrop: {
    title: { en: "Cyber-cat #07", cn: "赛博猫 #07" },
    slotId: "mika-latest",
    likes: "2.4k",
    views: "18k",
    image: "/uploads/latest.svg",
  },

  visitors: { count: "1.3k", delta: { en: "+22% this week", cn: "本周 +22%" } },

  brainNote: {
    body: {
      en: "started a new AI brush set today and it's unreasonably good at fur. cyber-cats about to get so fluffy. dropping the pack this weekend 🐾",
      cn: "今天调了一套新的 AI 笔刷，画毛发好用到离谱。赛博猫马上要变得超级蓬松，这周末就发笔刷包 🐾",
    },
    tags: { en: ["#aiart", "#wip", "#brushes"], cn: ["#AI绘画", "#进行中", "#笔刷"] },
    timeAgo: { en: "2h ago", cn: "2 小时前" },
  },

  tools: ["Procreate", "Blender", "Figma", "Aseprite", "ComfyUI", "Photoshop"],

  skills: [
    { label: { en: "Illustration", cn: "插画" }, value: 94, color: "pink" },
    { label: { en: "AI / generative", cn: "AI / 生成" }, value: 88, color: "blue" },
    { label: { en: "Pixel & game art", cn: "像素 & 游戏美术" }, value: 76, color: "green" },
    { label: { en: "UI / design", cn: "UI / 设计" }, value: 70, color: "yellow" },
  ],

  works: [
    {
      id: "w1", category: "Art", color: "pink", span: 2, aspect: "16/9", likes: "2.4k", views: "18k", image: "/uploads/w1.svg",
      title: { en: "Cyber-Cats", cn: "赛博猫" },
      tag: { en: "illustration series", cn: "插画系列" },
      desc: {
        en: "An ongoing series of neon street-cats living in a rain-soaked megacity. 24 pieces and counting — painted in Procreate with a custom AI fur brush.",
        cn: "一个持续更新的系列，画的是生活在雨夜霓虹大都市里的街猫。已经画了 24 张还在继续——用 Procreate 加自调的 AI 毛发笔刷完成。",
      },
    },
    {
      id: "w2", category: "Design", color: "blue", span: 1, aspect: "4/5", likes: "1.1k", views: "9.3k", image: "/uploads/w2.svg",
      title: { en: "Dreamcore Diner", cn: "梦核小餐馆" },
      tag: { en: "indie game art", cn: "独立游戏美术" },
      desc: {
        en: "Full art direction & key frames for a cozy-horror visual novel. Backgrounds, UI, and a very haunted milkshake.",
        cn: "为一款治愈系恐怖视觉小说做的整体美术和关键帧。背景、UI，还有一杯非常闹鬼的奶昔。",
      },
    },
    {
      id: "w3", category: "Code", color: "green", span: 1, aspect: "4/5", likes: "864", views: "12k", image: "/uploads/w3.svg",
      title: { en: "neon.css", cn: "neon.css" },
      tag: { en: "open-source toy", cn: "开源小玩具" },
      desc: {
        en: "A tiny CSS library of glowing, animated gradient borders. One class, infinite vibes. ~400 stars on GitHub.",
        cn: "一个超小的 CSS 库，专门做会发光、会动的渐变描边。一个 class，氛围拉满。GitHub 上大概 400 个 star。",
      },
    },
    {
      id: "w4", category: "Art", color: "yellow", span: 1, aspect: "1/1", likes: "3.2k", views: "22k", image: "/uploads/w4.svg",
      title: { en: "Sticker Pack v3", cn: "贴纸包 v3" },
      tag: { en: "cursed stickers", cn: "抽象贴纸" },
      desc: {
        en: "48 chaotic die-cut stickers. Goblins, blobs, and one suspiciously legal-looking frog.",
        cn: "48 张乱七八糟的异形贴纸。小哥布林、史莱姆，还有一只看起来可疑地正经的青蛙。",
      },
    },
    {
      id: "w5", category: "Code", color: "pink", span: 1, aspect: "1/1", likes: "1.7k", views: "15k", image: "/uploads/w5.svg",
      title: { en: "AI Portrait Lab", cn: "AI 肖像实验室" },
      tag: { en: "web tool", cn: "网页工具" },
      desc: {
        en: "A browser tool that turns a selfie into 6 painted styles. Built with a ComfyUI pipeline + a little React front-end.",
        cn: "一个网页工具，把自拍变成 6 种绘画风格。用 ComfyUI 流程加一点 React 前端搭起来的。",
      },
    },
    {
      id: "w6", category: "Design", color: "blue", span: 2, aspect: "16/9", likes: "940", views: "7.8k", image: "/uploads/w6.svg",
      title: { en: "Zine — GLITCH", cn: "故障 Zine" },
      tag: { en: "print zine", cn: "独立刊物" },
      desc: {
        en: "A 32-page risograph zine about digital decay. Sold out twice. Reprint when i feel like it.",
        cn: "一本 32 页的孔版印刷 zine，主题是数字世界的衰败。卖断货两次了，什么时候想加印再加印。",
      },
    },
    {
      id: "w7", category: "Art", color: "green", span: 1, aspect: "4/5", likes: "1.9k", views: "14k", image: "/uploads/w7.svg",
      title: { en: "Pixel Familiars", cn: "像素小宠" },
      tag: { en: "pixel art", cn: "像素艺术" },
      desc: {
        en: "Tiny animated companions for your desktop. Each one has a personality and zero respect for your deadlines.",
        cn: "桌面上的迷你动画小宠物。每一只都有自己的脾气，而且完全不在乎你的 deadline。",
      },
    },
    {
      id: "w8", category: "Design", color: "yellow", span: 1, aspect: "4/5", likes: "720", views: "6.1k", image: "/uploads/w8.svg",
      title: { en: "Moodboard 404", cn: "情绪板 404" },
      tag: { en: "web experiment", cn: "网页实验" },
      desc: {
        en: "A generative moodboard that builds itself from whatever you're feeling. Mostly builds chaos.",
        cn: "一个会自己生成的情绪板，根据你当下的心情拼出来。大多数时候拼出来的是混乱。",
      },
    },
  ],

  links: [
    {
      kind: "insta", label: { en: "Instagram", cn: "Instagram" },
      handle: { en: "@mika.draws · 24.8k", cn: "@mika.draws · 24.8k" },
      href: "https://instagram.com", color: "pink",
    },
    {
      kind: "github", label: { en: "GitHub", cn: "GitHub" },
      handle: { en: "@mika-chen · 14 repos", cn: "@mika-chen · 14 个仓库" },
      href: "https://github.com", color: "card",
    },
    {
      kind: "mail", label: { en: "Email", cn: "邮箱" },
      handle: { en: "hey@mika.exe", cn: "hey@mika.exe" },
      href: "mailto:hey@mika.exe", color: "blue",
    },
  ],

  commission: {
    open: true,
    slotsLeft: 3,
    priceFrom: "$80",
    slotsPhrase: { en: "3 slots left this month", cn: "本月还剩 3 个名额" },
  },

  activity: [
    { who: "@neon_kid", action: { en: "started following you", cn: "关注了你" }, time: { en: "2m", cn: "2分钟" }, color: "blue" },
    { who: "@pixel.witch", action: { en: "liked Cyber-cat #07", cn: "赞了 赛博猫 #07" }, time: { en: "18m", cn: "18分钟" }, color: "pink" },
    { who: "@studio.haze", action: { en: "sent a commission request", cn: "发来一条约稿请求" }, time: { en: "1h", cn: "1小时" }, color: "green" },
  ],
};
