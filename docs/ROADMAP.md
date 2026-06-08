# personaWeb 路线图 — 从"展示站"到"个性主页托管平台"

> 目标:让任意用户**注册 → 在线编辑 → 一键发布**自己的个性主页,
> 公开访问地址形如 `personaweb.com/@username`(后期支持自定义域名)。
> 形态:**托管型多租户 SaaS**(类比 Linktree / Bento.me)。

---

## 0. 现状盘点(已完成的地基)

- 一套完整响应式 UI(手机 + 电脑),双主题可切(cyber / warm)。
- **数据驱动**:所有内容来自 `lib/mock-profile.ts`,组件只吃 props/Context。
- **`lib/get-profile.ts` 数据接缝**:换成"按用户查库"只改这一处,组件不动。
- 清晰的数据模型 `lib/types.ts`(profile/works/links/skills/…,带 `{en,cn}` 双语)。
- 主题系统(`data-theme` + CSS 变量)→ 将来变成"用户可选模板/皮肤"。
- 图片 `ImageSlot` 已预留 `src` 接口 → 接真实上传无需改结构。

**结论:"一个站长什么样"做完了;缺"很多人各自拥有一个站,并能自己编辑 + 发布"。**

---

## 1. 目标架构

```
访客         personaweb.com/@mika        → 公开 persona 页(读 DB 渲染现有 UI)
站长         personaweb.com/dashboard    → 登录后在线编辑器 + 实时预览
访客/新人    personaweb.com/             → 产品落地页 + 注册引导
登录         /sign-in /sign-up           → Clerk
(后期)      mika.personaweb.com         → 子域名 / 自定义域名
```

- **同一个 Next.js 应用**服务所有用户站点(多租户),数据在数据库,按 `username` 取数。
- 公开页用现有的 `CyberDashboard`,数据源从 `getProfile()` 换成"按用户名查库"。
- 编辑器是**全新的最大模块**(现在的站是只读展示)。

---

## 2. 技术选型(Vercel 原生优先)

| 能力 | 选型 | 备注 |
|---|---|---|
| 框架/部署 | Next.js 16 App Router + Vercel | 已有 |
| 数据库 | **Neon Postgres**(Vercel Marketplace)+ **Drizzle ORM** | 轻量、TS 友好;自动注入 env |
| 认证 | **Clerk**(Vercel Marketplace 原生)或 Sign in with Vercel | 推荐 Clerk,自带用户管理/邮箱验证 |
| 图片存储 | **Vercel Blob** | 替代占位 SVG,`ImageSlot.src` 直接用 |
| 表单/校验 | React Hook Form + **Zod** | 编辑器表单 + 服务端校验 |
| OG/分享卡 | `next/og`(`@vercel/og`) | 每个用户生成专属分享图 |
| 分析(后期) | Vercel Web Analytics | 替换假的"访客"卡 |
| 付费(后期) | Stripe 或 Vercel 原生计费 | 先免费版 |

---

## 3. 数据模型演进

先用 **JSONB 整存**(最快跑通),后续需要按字段查询/统计时再拆表。

```
users
  id            (= Clerk user id)
  email
  username      unique   ← 也是公开地址 /@username
  plan          'free' | 'pro'        (后期)
  created_at

sites
  id
  user_id       fk → users.id
  username      unique   (冗余,便于公开页直接按 username 查)
  published     bool     (草稿/已发布)
  theme         'cyber' | 'warm'
  default_lang  'en' | 'cn'
  data          JSONB    ← 现在 MockData 的形状原样存(profile/works/links/...)
  updated_at

guestbook_entries   (后期)
  id, site_id, author, message, created_at, approved
```

**`getProfile()` 演进:**
- 现在:`getProfile(): MockData` 返回 mock
- M1:`getProfile(username): Promise<MockData | null>` 查 `sites`
- M2+:`getMyDraft()` 按登录用户取本人草稿(编辑器用)

> 关键优势:`MockData` 这套 schema 不变,DB 里就存这个形状 → **组件层零改动**。

---

## 4. 分阶段路线图

### M0 · 选型落地与基建(不写业务逻辑)
- 在 Vercel 建项目,Marketplace 开通 **Neon Postgres + Vercel Blob**,接入 **Clerk**。
- 装 Drizzle + Zod;配置环境变量(`vercel env pull` 到本地)。
- 定 schema、跑首个 migration。
- **完成标准**:本地能连库、能登录、能上传一张测试图。

### M1 · 单用户先接库(打通数据通路,先不做登录)
- 把现有 Mika 数据作为**一条 `sites` 记录**写进库(seed)。
- `getProfile(username)` 改为查库;新增公开路由 `app/@[username]/page.tsx` 渲染现有 UI。
- **完成标准**:访问 `/@mika` 是从数据库渲染出来的(不是 mock)。✅ 证明接缝可用。

### M2 · 认证 + 归属
- 接 Clerk:`/sign-in` `/sign-up`;中间件保护 `/dashboard`。
- 注册时:让用户选 `username`(唯一性校验、保留词过滤)→ 自动建 `users` + 一条默认 `sites`(用现有 mock 当模板预填)。
- `/dashboard` 显示"你的站"。
- **完成标准**:两个不同账号注册后各自拥有 `/@a`、`/@b`。

### M3 · 在线编辑器(平台核心,工作量最大)
分块表单,逐个 section 可编辑 + **实时预览**(复用 `CyberDashboard` 渲染草稿):
- 身份:名字 / handle / 头像(上传)/ 简介 / 状态 / 坐标 / 角色 / 标签
- 作品 works:增删改 + 封面上传 + 排序
- 链接 links、技能 skills、工具 tools
- 主题(cyber/warm)、默认语言、是否启用双语
- 上传走 **Vercel Blob** → 存 URL 进 `data`
- 服务端 Zod 校验 + 保存(Server Action)
- **完成标准**:用户能改完所有内容并保存,刷新仍在。

### M4 · 公开发布 + 多租户打磨
- `published` 开关:未发布的 `/@username` 给私密/占位页;已发布公开可见。
- 未知用户名 → 404;区分"访客看" vs "本人看"(本人页带"编辑"入口)。
- 简单 onboarding:注册后引导填昵称 + 选模板 + 填基本信息。
- **完成标准**:注册→编辑→发布→别人能访问,闭环跑通(**MVP 完成**)。

### M5 · 落地页 + SEO/分享
- 把 `/` 从"重定向到预览"改成**产品落地页 + 注册 CTA**。
- 每个用户站点:专属 `<title>`/`description`/OG 图(`next/og`)、`/@username` 可被分享/抓取。
- **完成标准**:分享 `/@username` 到社交平台有正确预览卡。

### M6 · 增长与变现(按需)
- 自定义域名 / 子域名(Vercel Domains API + 通配符 + 中间件)。
- 套餐与计费(免费/Pro:解锁自定义域名、更多模板、去水印)。
- 真实数据:Vercel Analytics 接"访客"卡;留言簿落库 + 审核;(可选)Spotify "now playing"。
- 模板/主题市场(同 `data-theme` 模式,加皮肤即可)。

---

## 5. 需要尽早决定的事

1. **"动态/假数据"卡片怎么处理**(now playing / 访客 / live activity / 留言簿):
   建议 MVP 阶段一律改成**用户可编辑的静态值**或可隐藏;真实集成放 M6。
2. **双语是否每个用户都要**:建议做成**用户可选开关**,默认单语,降低编辑成本。
3. **用户名规则**:长度、保留词(admin/api/dashboard/@…)、能否改名(影响公开 URL)。
4. **草稿 vs 已发布**:是否要"编辑不影响线上,点发布才生效"(M3 是直存,M4 加发布位;要不要真正的草稿/版本另算)。
5. **隐私/合规**:数据导出/删除、内容审核、滥用与限流(Vercel WAF/BotID 可后置)。

---

## 6. 非功能性清单(别漏)
- 输入校验(Zod)+ 服务端再校验;username 唯一索引。
- 图片大小/类型限制、压缩;Blob 公私权限。
- 限流(注册/上传/保存)、基础风控。
- 数据库备份;迁移流程(Drizzle migrations)。
- 错误监控(Vercel 自带 + 可加 Sentry)。

---

## 7. 建议的下一步
按 **M0 → M1 → M2 → M3 → M4** 推进,M4 即为可上线的 MVP。
M1 最能立刻验证架构(把现有站接进数据库),风险最低、信心最高,建议作为动手第一步。
