// desktop.jsx — bilingual desktop personaWeb (icons, i18n, data, screens)

/* ============ icons ============ */
const D = {
  grid:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2"/></svg>,
  user:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4.5 20c.8-3.8 4-6 7.5-6s6.7 2.2 7.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  layers:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m3 13 9 5 9-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
  link:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M9 15l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M11 6.5l1.4-1.4a4 4 0 0 1 5.6 5.6L16.5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M13 17.5 11.6 19a4 4 0 0 1-5.6-5.6L7.5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  arrow:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  arrowUR:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  play:(p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 5.5v13l11-6.5z"/></svg>,
  pause:(p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1.4"/><rect x="14" y="5" width="4" height="14" rx="1.4"/></svg>,
  heart:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 7.6 3.9 3.9 0 0 1 19 10.6c0 5-7 9.4-7 9.4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
  eye:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="2"/></svg>,
  mail:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  github:(p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.1.63-1.35-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>,
  insta:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="18" height="18" rx="5.4" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>,
  game:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="2.5" y="7" width="19" height="10" rx="5" stroke="currentColor" strokeWidth="2"/><path d="M7 11v2M6 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="16" cy="11.5" r="1.1" fill="currentColor"/><circle cx="18" cy="13.5" r="1.1" fill="currentColor"/></svg>,
  pin:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="2"/></svg>,
  copy:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="9" y="9" width="11" height="11" rx="2.6" stroke="currentColor" strokeWidth="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  share:(p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="6" cy="12" r="2.4" stroke="currentColor" strokeWidth="2"/><circle cx="17" cy="6" r="2.4" stroke="currentColor" strokeWidth="2"/><circle cx="17" cy="18" r="2.4" stroke="currentColor" strokeWidth="2"/><path d="m8.2 10.8 6.6-3.4M8.2 13.2l6.6 3.4" stroke="currentColor" strokeWidth="2"/></svg>,
};
function DStar({size=120, color="var(--pink)", glow=true}){
  return <svg width={size} height={size} viewBox="-50 -50 100 100" style={{filter: glow?`drop-shadow(0 0 26px ${color})`:"none", display:"block"}}>
    <path d="M0,-50 C5,-18 18,-5 50,0 C18,5 5,18 0,50 C-5,18 -18,5 -50,0 C-18,-5 -5,-18 0,-50 Z" fill={color}/>
  </svg>;
}
function DTwinkle({size=16, color="#fff"}){
  return <svg width={size} height={size} viewBox="-12 -12 24 24" style={{display:"block"}}><path d="M0,-12 C1.5,-4 4,-1.5 12,0 C4,1.5 1.5,4 0,12 C-1.5,4 -4,1.5 -12,0 C-4,-1.5 -1.5,-4 0,-12Z" fill={color}/></svg>;
}
function DEq({color}){ return <div className="eq" style={{color}}>{[0,.15,.3,.45,.2].map((d,i)=><span key={i} style={{animationDelay:`-${d}s`}}/>)}</div>; }

/* ============ i18n ============ */
const STR = {
  en:{
    nav:{ dashboard:"Dashboard", persona:"Persona", works:"Works", connect:"Connect" },
    cover:{ eyebrow:"welcome to my corner of the net", role:"digital illustrator · AI creator · certified game goblin · drawing cyber-cats from a tiny room ✦", enter:"step inside", footL:["est. 2019","made with chaos","desktop v3.0"], online:"online" },
    id:{ roles:["Illustrator","AI Artist","Game Goblin","Designer"], status:"open for commissions", menu:"MENU", here:"YOU ARE HERE", loc:"Taipei · UTC+8" },
    top:{
      dashboard:{t:"Hey, I'm Mika", s:"thursday · 23:14 · taipei"},
      persona:{t:"Persona", s:"the human behind the cats"},
      works:{t:"Works", s:"pick your poison"},
      connect:{t:"Let's connect", s:"find me across the net"},
    },
    share:"Share",
    dash:{
      vibe:"TODAY'S VIBE", vibeVal:"feral but functional",
      currently:"CURRENTLY", currentlyVal:"Illustrating ✦ Chapter 7 cover",
      nowPlaying:"NOW PLAYING", track:"NEON DRIFT", artist:"AKIRA — midnight static",
      latest:"LATEST DROP", latestVal:"Cyber-cat #07",
      visitors:"VISITORS", visitorsSub:"+22% this week",
      note:"FROM THE BRAIN", noteTime:"2h ago",
      noteBody:"started a new AI brush set today and it's unreasonably good at fur. cyber-cats about to get so fluffy. dropping the pack this weekend 🐾",
      noteTags:["#aiart","#wip","#brushes"],
      toolbox:"THE TOOLBOX",
    },
    right:{
      commission:"COMMISSIONS OPEN", slots:"3 slots left this month", cta:"start a request",
      links:"LINKS", activity:"LIVE ACTIVITY",
      feed:[{w:"@neon_kid", a:"started following you", t:"2m"},{w:"@pixel.witch", a:"liked Cyber-cat #07", t:"18m"},{w:"@studio.haze", a:"sent a commission request", t:"1h"}],
    },
    works:{ filters:["All","Art","Design","Code"], count:"pieces", view:"view full project", likes:"likes", views:"views" },
    persona:{ bio:"21 · drawing cyber-cats & dreamscapes from a tiny room in Taipei. i make AI-assisted art, tiny games and the occasional cursed sticker pack.",
      stats:[["24.8k","followers"],["132","works"],["2019","since"]],
      vibeTitle:"the vibe", tags:["illustrator","AI artist","gamer","designer","gen z","chaos goblin"],
      nowTitle:"currently", playing:["PLAYING","Silksong"], listening:["LISTENING","midnight static"], based:["BASED IN","Taipei"],
      skillsTitle:"what i'm good at", skills:[["Illustration",94],["AI / generative",88],["Pixel & game art",76],["UI / design",70]],
      toolsTitle:"the toolbox" },
    connect:{ banner:"COMMISSIONS OPEN", bannerSlots:"3 slots left this month",
      links:[{k:"insta",label:"Instagram",handle:"@mika.draws · 24.8k"},{k:"github",label:"GitHub",handle:"@mika-chen · 14 repos"},{k:"mail",label:"Email",handle:"hey@mika.exe"}],
      copy:"copy hey@mika.exe", copied:"copied! ✦",
      guestTitle:"sign the guestbook", guestSub:"leave a hello — the wall updates live", guestPh:"say something nice…",
      foot:"made by Mika" },
    tools:["Procreate","Blender","Figma","Aseprite","ComfyUI","Photoshop"],
  },
  cn:{
    nav:{ dashboard:"状态面板", persona:"人格档案", works:"作品项目", connect:"联系链接" },
    cover:{ eyebrow:"欢迎来到我的网络小角落", role:"数字插画师 · AI 创作者 · 资深游戏迷 · 在小房间里画赛博猫 ✦", enter:"进来看看", footL:["建于 2019","用混乱制作","桌面版 v3.0"], online:"在线" },
    id:{ roles:["插画师","AI 创作者","游戏迷","设计师"], status:"接稿中", menu:"导航", here:"当前位置", loc:"台北 · UTC+8" },
    top:{
      dashboard:{t:"嗨，我是米卡", s:"周四 · 23:14 · 台北"},
      persona:{t:"人格档案", s:"赛博猫背后的那个人"},
      works:{t:"作品项目", s:"随便挑一个看看"},
      connect:{t:"一起联系吧", s:"在网上的各个角落找到我"},
    },
    share:"分享",
    dash:{
      vibe:"今日状态", vibeVal:"又菜又爱玩",
      currently:"正在进行", currentlyVal:"正在画 ✦ 第 7 章封面",
      nowPlaying:"正在播放", track:"NEON DRIFT", artist:"AKIRA — midnight static",
      latest:"最新作品", latestVal:"赛博猫 #07",
      visitors:"访客", visitorsSub:"本周 +22%",
      note:"脑内碎碎念", noteTime:"2 小时前",
      noteBody:"今天调了一套新的 AI 笔刷，画毛发好用到离谱。赛博猫马上要变得超级蓬松，这周末就发笔刷包 🐾",
      noteTags:["#AI绘画","#进行中","#笔刷"],
      toolbox:"我的工具箱",
    },
    right:{
      commission:"接稿中", slots:"本月还剩 3 个名额", cta:"发起约稿",
      links:"链接", activity:"实时动态",
      feed:[{w:"@neon_kid", a:"关注了你", t:"2分钟"},{w:"@pixel.witch", a:"赞了 赛博猫 #07", t:"18分钟"},{w:"@studio.haze", a:"发来一条约稿请求", t:"1小时"}],
    },
    works:{ filters:["全部","插画","设计","代码"], count:"件作品", view:"查看完整项目", likes:"喜欢", views:"浏览" },
    persona:{ bio:"21 岁 · 在台北的小房间里画赛博猫和梦境。做 AI 辅助的插画、小游戏，偶尔出一套抽象贴纸包。",
      stats:[["24.8k","粉丝"],["132","作品"],["2019","起始"]],
      vibeTitle:"我的标签", tags:["插画师","AI 创作者","游戏迷","设计师","00后","抽象小鬼"],
      nowTitle:"正在", playing:["在玩","丝之歌"], listening:["在听","midnight static"], based:["坐标","台北"],
      skillsTitle:"我擅长什么", skills:[["插画",94],["AI / 生成",88],["像素 & 游戏美术",76],["UI / 设计",70]],
      toolsTitle:"工具箱" },
    connect:{ banner:"接稿中", bannerSlots:"本月还剩 3 个名额",
      links:[{k:"insta",label:"Instagram",handle:"@mika.draws · 24.8k"},{k:"github",label:"GitHub",handle:"@mika-chen · 14 个仓库"},{k:"mail",label:"邮箱",handle:"hey@mika.exe"}],
      copy:"复制 hey@mika.exe", copied:"已复制 ✦",
      guestTitle:"留个言吧", guestSub:"打个招呼 — 留言墙会实时更新", guestPh:"说点好听的…",
      foot:"由 米卡 制作" },
    tools:["Procreate","Blender","Figma","Aseprite","ComfyUI","Photoshop"],
  },
};

/* ============ works data (bilingual) ============ */
const DWORKS=[
  {id:"w1", cat:"Art", c:"var(--pink)", span:2, ar:"16/9", likes:"2.4k", views:"18k",
    t:{en:"Cyber-Cats",cn:"赛博猫"}, tag:{en:"illustration series",cn:"插画系列"},
    desc:{en:"An ongoing series of neon street-cats living in a rain-soaked megacity. 24 pieces and counting — painted in Procreate with a custom AI fur brush.",
          cn:"一个持续更新的系列，画的是生活在雨夜霓虹大都市里的街猫。已经画了 24 张还在继续——用 Procreate 加自调的 AI 毛发笔刷完成。"}},
  {id:"w2", cat:"Design", c:"var(--blue)", span:1, ar:"4/5", likes:"1.1k", views:"9.3k",
    t:{en:"Dreamcore Diner",cn:"梦核小餐馆"}, tag:{en:"indie game art",cn:"独立游戏美术"},
    desc:{en:"Full art direction & key frames for a cozy-horror visual novel. Backgrounds, UI, and a very haunted milkshake.",
          cn:"为一款治愈系恐怖视觉小说做的整体美术和关键帧。背景、UI，还有一杯非常闹鬼的奶昔。"}},
  {id:"w3", cat:"Code", c:"var(--green)", span:1, ar:"4/5", likes:"864", views:"12k",
    t:{en:"neon.css",cn:"neon.css"}, tag:{en:"open-source toy",cn:"开源小玩具"},
    desc:{en:"A tiny CSS library of glowing, animated gradient borders. One class, infinite vibes. ~400 stars on GitHub.",
          cn:"一个超小的 CSS 库，专门做会发光、会动的渐变描边。一个 class，氛围拉满。GitHub 上大概 400 个 star。"}},
  {id:"w4", cat:"Art", c:"var(--yellow)", span:1, ar:"1/1", likes:"3.2k", views:"22k",
    t:{en:"Sticker Pack v3",cn:"贴纸包 v3"}, tag:{en:"cursed stickers",cn:"抽象贴纸"},
    desc:{en:"48 chaotic die-cut stickers. Goblins, blobs, and one suspiciously legal-looking frog.",
          cn:"48 张乱七八糟的异形贴纸。小哥布林、史莱姆，还有一只看起来可疑地正经的青蛙。"}},
  {id:"w5", cat:"Code", c:"var(--pink)", span:1, ar:"1/1", likes:"1.7k", views:"15k",
    t:{en:"AI Portrait Lab",cn:"AI 肖像实验室"}, tag:{en:"web tool",cn:"网页工具"},
    desc:{en:"A browser tool that turns a selfie into 6 painted styles. Built with a ComfyUI pipeline + a little React front-end.",
          cn:"一个网页工具，把自拍变成 6 种绘画风格。用 ComfyUI 流程加一点 React 前端搭起来的。"}},
  {id:"w6", cat:"Design", c:"var(--blue)", span:2, ar:"16/9", likes:"940", views:"7.8k",
    t:{en:"Zine — GLITCH",cn:"故障 Zine"}, tag:{en:"print zine",cn:"独立刊物"},
    desc:{en:"A 32-page risograph zine about digital decay. Sold out twice. Reprint when i feel like it.",
          cn:"一本 32 页的孔版印刷 zine，主题是数字世界的衰败。卖断货两次了，什么时候想加印再加印。"}},
  {id:"w7", cat:"Art", c:"var(--green)", span:1, ar:"4/5", likes:"1.9k", views:"14k",
    t:{en:"Pixel Familiars",cn:"像素小宠"}, tag:{en:"pixel art",cn:"像素艺术"},
    desc:{en:"Tiny animated companions for your desktop. Each one has a personality and zero respect for your deadlines.",
          cn:"桌面上的迷你动画小宠物。每一只都有自己的脾气，而且完全不在乎你的 deadline。"}},
  {id:"w8", cat:"Design", c:"var(--yellow)", span:1, ar:"4/5", likes:"720", views:"6.1k",
    t:{en:"Moodboard 404",cn:"情绪板 404"}, tag:{en:"web experiment",cn:"网页实验"},
    desc:{en:"A generative moodboard that builds itself from whatever you're feeling. Mostly builds chaos.",
          cn:"一个会自己生成的情绪板，根据你当下的心情拼出来。大多数时候拼出来的是混乱。"}},
];
const DCATMAP={ Art:{en:"Art",cn:"插画"}, Design:{en:"Design",cn:"设计"}, Code:{en:"Code",cn:"代码"} };

/* ============ shared atoms ============ */
function DSpark({color}){
  return <svg viewBox="0 0 120 44" width="100%" height="38" preserveAspectRatio="none" style={{display:"block"}}>
    <polyline points="0,34 14,30 26,32 38,20 50,24 62,10 74,16 86,6 98,12 110,4 120,8" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
function DAvatar({id, size, ring}){
  return <image-slot id={id} shape="circle" style={{width:size, height:size, borderRadius:"50%", flex:"0 0 auto", boxShadow: ring?`0 0 0 2px ${ring}`:"0 0 0 1px var(--line)"}} placeholder=""></image-slot>;
}

/* ============ LEFT RAIL ============ */
function LeftRail({lang, page, setPage, onLogo}){
  const t=STR[lang], id=t.id;
  const items=[["dashboard",D.grid],["persona",D.user],["works",D.layers],["connect",D.link]];
  return (
    <aside className="lrail">
      <button className="logo tap" onClick={onLogo}><span style={{color:"var(--blue)"}}>✦</span> personaWeb</button>

      <div className="wc idcard">
        <div style={{display:"flex", gap:14, alignItems:"center"}}>
          <DAvatar id="mika-face" size={66} ring="var(--pink)"/>
          <div style={{minWidth:0}}>
            <div className="h-disp" style={{fontSize:22, color:"#fff", lineHeight:1}}>Mika Chen</div>
            <div style={{fontSize:13, color:"var(--blue)", fontWeight:600, marginTop:4}}>@mika.draws</div>
          </div>
        </div>
        <div className="pill statuspill"><span className="dot live" style={{background:"var(--green)"}}></span> {id.status}</div>
        <div className="taglist">
          {id.roles.map((r,i)=><span key={i} className="rtag">{r}</span>)}
        </div>
      </div>

      <nav className="wc navcard">
        <div className="eyebrow" style={{padding:"2px 6px 10px"}}>{id.menu}</div>
        {items.map(([k,I])=>(
          <button key={k} className={"navlink tap"+(page===k?" on":"")} onClick={()=>setPage(k)}>
            <I width="20" height="20"/><span>{t.nav[k]}</span>
            {page===k && <span className="navdot">●</span>}
          </button>
        ))}
      </nav>

      <div className="wc loccard">
        <span className="eyebrow">{id.here}</span>
        <div style={{display:"flex", alignItems:"center", gap:8, marginTop:8, color:"#cfcfcf", fontSize:13, fontWeight:600}}>
          <D.pin width="16" height="16" style={{color:"var(--green)"}}/> {id.loc}
        </div>
      </div>
    </aside>
  );
}

/* ============ TOP BAR (with CN/EN toggle) ============ */
function TopBar({page, lang, setLang}){
  const tt=STR[lang].top[page] || STR[lang].top.dashboard;
  return (
    <header className="topbar">
      <div style={{minWidth:0}}>
        <h1 className="h-disp" style={{fontSize:34, color:"#fff", lineHeight:1}}>{tt.t}</h1>
        <div className="eyebrow" style={{marginTop:8}}>{tt.s}</div>
      </div>
      <div style={{display:"flex", gap:12, alignItems:"center"}}>
        <div className="seg">
          <button className={"segbtn tap"+(lang==="cn"?" on":"")} onClick={()=>setLang("cn")}>中文</button>
          <button className={"segbtn tap"+(lang==="en"?" on":"")} onClick={()=>setLang("en")}>EN</button>
        </div>
        <button className="sharebtn tap"><D.share width="18" height="18"/> {STR[lang].share}</button>
      </div>
    </header>
  );
}

/* ============ RIGHT RAIL ============ */
function RightRail({lang}){
  const r=STR[lang].right, cn=STR[lang].connect;
  const lkIcon={insta:D.insta, github:D.github, mail:D.mail};
  const lkColor={insta:"var(--pink)", github:"#fff", mail:"var(--blue)"};
  return (
    <aside className="rrail">
      <div className="wc neon-green commcard">
        <div className="pill" style={{padding:0, color:"var(--ink)", fontSize:11.5, fontWeight:700, letterSpacing:".1em"}}><span className="dot live" style={{background:"var(--ink)"}}></span> {r.commission}</div>
        <div className="h-disp" style={{fontSize:20, color:"var(--ink)", marginTop:10, lineHeight:1.05}}>{r.slots}</div>
        <button className="commbtn tap">{r.cta} <D.arrowUR width="17" height="17"/></button>
        <div style={{position:"absolute", right:-6, bottom:-6, animation:"float 5s ease-in-out infinite"}}><DStar size={70} color="var(--ink)" glow={false}/></div>
      </div>

      <div className="wc">
        <div className="eyebrow" style={{marginBottom:12}}>{r.links}</div>
        <div className="col" style={{gap:9}}>
          {cn.links.map(l=>{ const I=lkIcon[l.k]; return (
            <a key={l.k} className="linkrow tap" href="#" onClick={e=>e.preventDefault()}>
              <span className="linkico" style={{color:lkColor[l.k]}}><I width="19" height="19"/></span>
              <span style={{flex:1, minWidth:0}}>
                <span className="linklabel">{l.label}</span>
                <span className="linkhandle">{l.handle}</span>
              </span>
              <D.arrowUR width="17" height="17" style={{color:"var(--txt-dim)"}}/>
            </a>
          );})}
        </div>
      </div>

      <div className="wc" style={{flex:1, minHeight:0, display:"flex", flexDirection:"column"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:13}}>
          <span className="eyebrow">{r.activity}</span>
          <span className="dot live" style={{background:"var(--pink)"}}></span>
        </div>
        <div className="col" style={{gap:14}}>
          {r.feed.map((f,i)=>(
            <div key={i} style={{display:"flex", gap:11, alignItems:"flex-start"}}>
              <span className="feeddot" style={{background:["var(--blue)","var(--pink)","var(--green)"][i]}}></span>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:13, color:"#eee", lineHeight:1.35}}><b style={{color:"#fff"}}>{f.w}</b> {f.a}</div>
                <div style={{fontSize:11, color:"var(--txt-dim)", marginTop:2}}>{f.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ============ DASHBOARD CENTER ============ */
function DMusic({lang}){
  const t=STR[lang].dash;
  const [playing,setPlaying]=React.useState(true);
  const [p,setP]=React.useState(38);
  React.useEffect(()=>{ if(!playing) return; const x=setInterval(()=>setP(v=>v>=100?0:v+0.5),320); return ()=>clearInterval(x); },[playing]);
  return (
    <div className="wc neon-pink" style={{gridColumn:"3", gridRow:"2 / 4", display:"flex", flexDirection:"column", padding:18}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>{t.nowPlaying}</span><DEq color="var(--ink)"/>
      </div>
      <image-slot id="mika-album" shape="rounded" radius="16" style={{width:"100%", aspectRatio:"1/1", margin:"14px 0", borderRadius:16}} placeholder="album"></image-slot>
      <div className="h-disp" style={{fontSize:20, color:"var(--ink)", lineHeight:1}}>{t.track}</div>
      <div style={{fontSize:12.5, fontWeight:600, color:"rgba(11,11,11,.62)", marginTop:3}}>{t.artist}</div>
      <div style={{marginTop:"auto", paddingTop:16}}>
        <div style={{height:5, borderRadius:3, background:"rgba(11,11,11,.22)", overflow:"hidden"}}><div style={{height:"100%", width:p+"%", background:"var(--ink)"}}></div></div>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:10}}>
          <span style={{fontSize:11, fontWeight:700, color:"rgba(11,11,11,.6)"}}>{"2:"+String(Math.floor(p/100*48)).padStart(2,"0")}</span>
          <button onClick={()=>setPlaying(x=>!x)} className="tap" style={{width:36, height:36, borderRadius:"50%", border:"none", background:"var(--ink)", color:"var(--pink)", display:"grid", placeItems:"center", cursor:"pointer"}}>{playing?<D.pause width="16" height="16"/>:<D.play width="16" height="16"/>}</button>
          <span style={{fontSize:11, fontWeight:700, color:"rgba(11,11,11,.6)"}}>-0:48</span>
        </div>
      </div>
    </div>
  );
}
function DashCenter({lang, setPage}){
  const t=STR[lang].dash;
  return (
    <div className="dashgrid">
      {/* vibe strip */}
      <div className="wc vibestrip" style={{gridColumn:"1 / 3", gridRow:"1"}}>
        <span className="h-disp" style={{fontSize:22, color:"#fff"}}>92%</span>
        <div style={{flex:1}}>
          <div className="eyebrow" style={{marginBottom:6}}>{t.vibe} · {t.vibeVal}</div>
          <div style={{height:7, borderRadius:4, background:"var(--card-2)", overflow:"hidden"}}><div style={{height:"100%", width:"92%", borderRadius:4, background:"linear-gradient(90deg,var(--blue),var(--green))"}}></div></div>
        </div>
      </div>
      {/* spark mini in r1 c3 spot is covered by pink later; put toolbox count here? keep clean: empty handled by pink spanning from r2 */}
      <div className="wc miniclock" style={{gridColumn:"3", gridRow:"1", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <span className="eyebrow">{t.visitors}</span>
        <span className="h-disp" style={{fontSize:20, color:"var(--blue)"}}>1.3k</span>
      </div>

      {/* currently big blue */}
      <div className="wc neon-blue tap" onClick={()=>setPage("works")} style={{gridColumn:"1 / 3", gridRow:"2", padding:20, display:"flex", flexDirection:"column"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
          <div>
            <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>{t.currently}</span>
            <div className="h-disp" style={{fontSize:26, color:"var(--ink)", marginTop:8, lineHeight:1.05}}>{t.currentlyVal}</div>
          </div>
          <div style={{animation:"spin 14s linear infinite"}}><DStar size={50} color="var(--ink)" glow={false}/></div>
        </div>
        <div style={{display:"flex", gap:6, marginTop:"auto", paddingTop:18, alignItems:"center"}}>
          {[1,1,1,1,0,0,0].map((f,i)=><span key={i} style={{flex:1, height:7, borderRadius:3, background:f?"var(--ink)":"rgba(11,11,11,.25)"}}></span>)}
          <span style={{fontSize:13, fontWeight:700, color:"var(--ink)", marginLeft:4}}>60%</span>
        </div>
      </div>

      {/* music pink (tall) */}
      <DMusic lang={lang}/>

      {/* latest green */}
      <div className="wc neon-green tap" onClick={()=>setPage("works")} style={{gridColumn:"1", gridRow:"3", padding:15, display:"flex", flexDirection:"column"}}>
        <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>{t.latest}</span>
        <image-slot id="mika-latest" shape="rounded" radius="13" style={{width:"100%", flex:1, minHeight:64, margin:"10px 0", borderRadius:13}} placeholder="art"></image-slot>
        <div className="h-disp" style={{fontSize:15, color:"var(--ink)", lineHeight:1}}>{t.latestVal}</div>
        <div style={{display:"flex", gap:11, marginTop:7, fontSize:11.5, fontWeight:700, color:"rgba(11,11,11,.62)"}}>
          <span style={{display:"flex", gap:4, alignItems:"center"}}><D.heart width="13" height="13"/> 2.4k</span>
          <span style={{display:"flex", gap:4, alignItems:"center"}}><D.eye width="13" height="13"/> 18k</span>
        </div>
      </div>

      {/* visitors yellow */}
      <div className="wc neon-yellow" style={{gridColumn:"2", gridRow:"3", padding:15, display:"flex", flexDirection:"column"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
          <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>{t.visitors}</span>
          <span className="h-disp" style={{fontSize:20, color:"var(--ink)"}}>1.3k</span>
        </div>
        <div style={{flex:1, display:"flex", alignItems:"center"}}><DSpark color="var(--ink)"/></div>
        <div style={{fontSize:11.5, fontWeight:700, color:"rgba(11,11,11,.62)"}}>{t.visitorsSub}</div>
      </div>

      {/* note dark */}
      <div className="wc tap" onClick={()=>setPage("persona")} style={{gridColumn:"1 / 3", gridRow:"4", padding:18, display:"flex", flexDirection:"column"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:9}}>
          <span className="eyebrow" style={{color:"var(--pink)", whiteSpace:"nowrap"}}>✦ {t.note}</span>
          <span style={{fontSize:11, color:"var(--txt-dim)", fontWeight:600}}>{t.noteTime}</span>
        </div>
        <p style={{fontSize:14, lineHeight:1.55, color:"#e8e8e8"}}>{t.noteBody}</p>
        <div style={{display:"flex", gap:10, marginTop:"auto", paddingTop:10}}>{t.noteTags.map(x=><span key={x} style={{fontSize:12.5, fontWeight:600, color:"var(--blue)", whiteSpace:"nowrap"}}>{x}</span>)}</div>
      </div>

      {/* toolbox c3 r4 */}
      <div className="wc neon-yellow" style={{gridColumn:"3", gridRow:"4", padding:16, display:"flex", flexDirection:"column"}}>
        <span className="eyebrow" style={{color:"rgba(11,11,11,.6)", marginBottom:11}}>{t.toolbox} ✦</span>
        <div style={{display:"flex", flexWrap:"wrap", gap:7, alignContent:"flex-start"}}>
          {STR[lang].tools.map(x=><span key={x} style={{padding:"6px 11px", borderRadius:999, background:"var(--ink)", color:"var(--yellow)", fontSize:12, fontWeight:600}}>{x}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ============ WORKS CENTER ============ */
function WorkModalD({w, lang, onClose}){
  const wk=STR[lang].works;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{position:"relative"}}>
          <image-slot id={"d-"+w.id} shape="rounded" radius="0" style={{width:"100%", aspectRatio:"16/9", borderRadius:"24px 24px 0 0"}} placeholder={w.t[lang]}></image-slot>
          <button onClick={onClose} className="tap modalx">×</button>
          <span className="pill" style={{position:"absolute", top:16, left:16, padding:"6px 13px", background:w.c, color:"var(--ink)", fontSize:12, fontWeight:700}}>{DCATMAP[w.cat][lang]}</span>
        </div>
        <div style={{padding:"22px 26px 26px"}}>
          <h2 className="h-disp" style={{fontSize:30, color:"#fff"}}>{w.t[lang]}</h2>
          <div style={{fontSize:13, color:w.c, fontWeight:600, marginTop:6}}>{w.tag[lang]}</div>
          <p style={{fontSize:15, lineHeight:1.65, color:"#cfcfcf", marginTop:16}}>{w.desc[lang]}</p>
          <div style={{display:"flex", gap:24, marginTop:20}}>
            <div><div className="h-disp" style={{fontSize:20, color:"#fff"}}>{w.likes}</div><div style={{fontSize:11.5, color:"var(--txt-dim)", fontWeight:600}}>{wk.likes}</div></div>
            <div><div className="h-disp" style={{fontSize:20, color:"#fff"}}>{w.views}</div><div style={{fontSize:11.5, color:"var(--txt-dim)", fontWeight:600}}>{wk.views}</div></div>
          </div>
          <button className="tap" style={{width:"100%", marginTop:22, padding:16, border:"none", background:"#fff", color:"#0a0a0a", borderRadius:999, fontFamily:"var(--fd)", fontSize:15, display:"flex", justifyContent:"center", gap:9, alignItems:"center", cursor:"pointer"}}>{wk.view} <D.arrowUR width="20" height="20"/></button>
        </div>
      </div>
    </div>
  );
}
function WorksCenter({lang}){
  const wk=STR[lang].works;
  const [cat,setCat]=React.useState("All");
  const [open,setOpen]=React.useState(null);
  const list=cat==="All"? DWORKS : DWORKS.filter(w=>w.cat===cat);
  const cats=["All","Art","Design","Code"];
  return (
    <div className="workswrap">
      <div style={{display:"flex", gap:9, marginBottom:18, flexWrap:"wrap"}}>
        {cats.map((c,i)=><button key={c} className={"chip tap"+(c===cat?" on":"")} onClick={()=>setCat(c)}>{wk.filters[i]}</button>)}
        <span style={{marginLeft:"auto", alignSelf:"center", fontSize:13, color:"var(--txt-dim)", fontWeight:600}}>{DWORKS.length} {wk.count}</span>
      </div>
      <div className="gallery">
        {list.map(w=>(
          <div key={w.id} className={"wc workcard tap"+(w.span===2?" wide":"")} onClick={()=>setOpen(w)}>
            <div style={{position:"relative"}}>
              <image-slot id={"d-"+w.id} shape="rounded" radius="0" style={{width:"100%", aspectRatio:w.ar, borderRadius:0}} placeholder={w.t[lang]}></image-slot>
              <span className="pill" style={{position:"absolute", top:10, left:10, padding:"5px 11px", background:w.c, color:"var(--ink)", fontSize:11, fontWeight:700}}>{DCATMAP[w.cat][lang]}</span>
            </div>
            <div style={{padding:"12px 14px 14px"}}>
              <div className="h-disp" style={{fontSize:16, color:"#fff", lineHeight:1.05}}>{w.t[lang]}</div>
              <div style={{fontSize:12, color:"var(--txt-dim)", marginTop:4, fontWeight:600}}>{w.tag[lang]}</div>
              <div style={{display:"flex", gap:13, marginTop:9, fontSize:11.5, fontWeight:700, color:"var(--txt-dim)"}}>
                <span style={{display:"flex", gap:4, alignItems:"center"}}><D.heart width="13" height="13"/> {w.likes}</span>
                <span style={{display:"flex", gap:4, alignItems:"center"}}><D.eye width="13" height="13"/> {w.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {open && <WorkModalD w={open} lang={lang} onClose={()=>setOpen(null)}/>}
    </div>
  );
}

/* ============ PERSONA CENTER ============ */
function PersonaCenter({lang, setPage}){
  const p=STR[lang].persona;
  return (
    <div className="personawrap">
      <div className="wc" style={{padding:22}}>
        <p style={{fontSize:16, lineHeight:1.65, color:"#dcdcdc", marginBottom:18}}>{p.bio}</p>
        <div style={{display:"flex", gap:0}}>
          {p.stats.map(([n,l],i)=>(<React.Fragment key={i}>
            {i>0 && <div style={{width:1, background:"var(--line)", margin:"0 18px"}}></div>}
            <div><div className="h-disp" style={{fontSize:26, color:["var(--pink)","var(--blue)","var(--green)"][i]}}>{n}</div><div style={{fontSize:12, color:"var(--txt-dim)", fontWeight:600, marginTop:3}}>{l}</div></div>
          </React.Fragment>))}
        </div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:16}}>
        <div className="wc" style={{padding:20}}>
          <div className="eyebrow" style={{marginBottom:13}}>{p.vibeTitle}</div>
          <div style={{display:"flex", flexWrap:"wrap", gap:8}}>
            {p.tags.map((tg,i)=>{ const c=["var(--pink)","var(--blue)","var(--green)","var(--yellow)","#fff","var(--pink)"][i]; return <span key={i} className="pill" style={{padding:"8px 14px", border:`1.5px solid ${c}`, color:c, fontSize:13}}>{tg}</span>; })}
          </div>
          <div className="eyebrow" style={{margin:"22px 0 13px"}}>{p.toolsTitle}</div>
          <div className="wc neon-yellow" style={{padding:14}}>
            <div style={{display:"flex", flexWrap:"wrap", gap:7}}>{STR[lang].tools.map(x=><span key={x} style={{padding:"6px 11px", borderRadius:999, background:"var(--ink)", color:"var(--yellow)", fontSize:12, fontWeight:600}}>{x}</span>)}</div>
          </div>
        </div>

        <div className="wc" style={{padding:20}}>
          <div className="eyebrow" style={{marginBottom:13}}>{p.nowTitle}</div>
          <div style={{display:"flex", gap:11, marginBottom:20}}>
            {[[p.playing,D.game,"var(--green)"],[p.listening,D.play,"var(--pink)"],[p.based,D.pin,"var(--blue)"]].map(([v,I,c],i)=>(
              <div key={i} style={{flex:1, minWidth:0}}>
                <div style={{width:32, height:32, borderRadius:10, background:c, color:"var(--ink)", display:"grid", placeItems:"center", marginBottom:8}}><I width="18" height="18"/></div>
                <div className="eyebrow" style={{fontSize:9.5}}>{v[0]}</div>
                <div style={{fontSize:13.5, fontWeight:600, color:"#fff", marginTop:3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{v[1]}</div>
              </div>
            ))}
          </div>
          <div className="eyebrow" style={{marginBottom:13}}>{p.skillsTitle}</div>
          <div className="col" style={{gap:13}}>
            {p.skills.map(([s,v],i)=>{ const c=["var(--pink)","var(--blue)","var(--green)","var(--yellow)"][i]; return (
              <div key={i}>
                <div style={{display:"flex", justifyContent:"space-between", marginBottom:6, gap:10}}><span style={{fontSize:13.5, fontWeight:600, color:"#eee", whiteSpace:"nowrap"}}>{s}</span><span style={{fontSize:12.5, fontWeight:700, color:c}}>{v}%</span></div>
                <div style={{height:7, borderRadius:4, background:"var(--card-2)", overflow:"hidden"}}><div style={{height:"100%", width:v+"%", borderRadius:4, background:c}}></div></div>
              </div>
            );})}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ CONNECT CENTER ============ */
function ConnectCenter({lang}){
  const c=STR[lang].connect;
  const [copied,setCopied]=React.useState(false);
  const lkIcon={insta:D.insta, github:D.github, mail:D.mail};
  const lkColor={insta:"var(--pink)", github:"var(--card)", mail:"var(--blue)"};
  const copy=()=>{ navigator.clipboard?.writeText("hey@mika.exe").catch(()=>{}); setCopied(true); setTimeout(()=>setCopied(false),1600); };
  return (
    <div className="connectwrap">
      <div className="wc neon-green" style={{padding:22, display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16}}>
        <div>
          <div className="pill" style={{padding:0, color:"var(--ink)", fontSize:12, fontWeight:700, letterSpacing:".08em", marginBottom:8}}><span className="dot live" style={{background:"var(--ink)"}}></span> {c.banner}</div>
          <div className="h-disp" style={{fontSize:24, color:"var(--ink)"}}>{c.bannerSlots}</div>
        </div>
        <div style={{animation:"float 5s ease-in-out infinite"}}><DStar size={64} color="var(--ink)" glow={false}/></div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:16}}>
        {c.links.map(l=>{ const I=lkIcon[l.k]; const dark=lkColor[l.k]==="var(--card)"; const ink=dark?"#fff":"var(--ink)"; return (
          <a key={l.k} className="wc tap" href="#" onClick={e=>e.preventDefault()} style={{padding:20, background:lkColor[l.k], border:dark?"1px solid var(--line)":"none", textDecoration:"none", display:"flex", flexDirection:"column", gap:14, minHeight:150}}>
            <span style={{width:50, height:50, borderRadius:15, background:dark?"var(--card-2)":"rgba(11,11,11,.14)", color:ink, display:"grid", placeItems:"center"}}><I width="26" height="26"/></span>
            <div style={{marginTop:"auto"}}>
              <div className="h-disp" style={{fontSize:18, color:ink}}>{l.label}</div>
              <div style={{fontSize:12.5, fontWeight:600, color:dark?"var(--txt-dim)":"rgba(11,11,11,.6)", marginTop:5, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{l.handle}</div>
            </div>
            <D.arrowUR width="20" height="20" style={{position:"absolute", top:20, right:20, color:ink, opacity:.8}}/>
          </a>
        );})}
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:14}}>
        <div className="wc neon-yellow" style={{padding:20}}>
          <div className="h-disp" style={{fontSize:18, color:"var(--ink)", marginBottom:6}}>{c.guestTitle}</div>
          <p style={{fontSize:13, fontWeight:600, color:"rgba(11,11,11,.65)", marginBottom:14}}>{c.guestSub}</p>
          <div style={{display:"flex", gap:9}}>
            <input placeholder={c.guestPh} style={{flex:1, height:48, borderRadius:14, border:"none", background:"var(--ink)", color:"#fff", padding:"0 16px", fontFamily:"var(--fu)", fontSize:14, outline:"none"}}/>
            <button className="tap" style={{width:48, height:48, borderRadius:14, border:"none", background:"var(--ink)", color:"var(--yellow)", display:"grid", placeItems:"center", cursor:"pointer"}}><D.arrow width="20" height="20"/></button>
          </div>
        </div>
        <button onClick={copy} className="tap wc" style={{border:"1px dashed var(--line)", background:"transparent", color:copied?"var(--green)":"#cfcfcf", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12, cursor:"pointer", fontSize:15, fontWeight:600}}>
          <D.copy width="24" height="24"/> {copied? c.copied : c.copy}
        </button>
      </div>

      <div style={{textAlign:"center", padding:"26px 0 8px"}}>
        <div className="h-disp" style={{fontSize:15, color:"#fff"}}><span style={{color:"var(--pink)"}}>✦</span> {c.foot}</div>
        <div style={{fontSize:11.5, color:"var(--txt-dim)", marginTop:6}}>personaWeb · desktop v3.0 · 2026</div>
      </div>
    </div>
  );
}

/* ============ COVER (full-bleed) ============ */
function DCover({lang, setLang, onEnter}){
  const c=STR[lang].cover;
  return (
    <div className="dcover">
      <div className="dcover-top">
        <div className="logo" style={{cursor:"default"}}><span style={{color:"var(--blue)"}}>✦</span> personaWeb</div>
        <div style={{display:"flex", gap:12, alignItems:"center"}}>
          <div className="seg">
            <button className={"segbtn tap"+(lang==="cn"?" on":"")} onClick={()=>setLang("cn")}>中文</button>
            <button className={"segbtn tap"+(lang==="en"?" on":"")} onClick={()=>setLang("en")}>EN</button>
          </div>
          <div className="pill" style={{padding:"7px 13px", border:"1px solid rgba(255,255,255,.18)", color:"#cfcfcf", fontSize:12}}><span className="dot live" style={{background:"var(--green)"}}></span> {c.online}</div>
        </div>
      </div>

      <div className="dcover-star">
        <div style={{animation:"float 6s ease-in-out infinite"}}><div style={{animation:"spin 36s linear infinite"}}><DStar size={300} color="var(--pink)"/></div></div>
      </div>
      {[[14,"22%",22,"#fff",0],[82,"26%",30,"var(--blue)",.6],[20,"60%",16,"var(--yellow)",1.2],[86,"62%",18,"#fff",.3],[8,"44%",13,"var(--green)",1.6]].map(([l,tp,s,col,d],i)=>(
        <div key={i} style={{position:"absolute", left:`${l}%`, top:tp, animation:`twk 2.6s ease-in-out ${d}s infinite`, zIndex:1}}><DTwinkle size={s} color={col}/></div>
      ))}

      <div className="dcover-bottom">
        <div className="eyebrow" style={{color:"var(--blue)", marginBottom:14}}>{c.eyebrow}</div>
        <h1 className="h-disp" style={{fontSize:72, color:"#fff", textTransform:"uppercase", lineHeight:.9}}>Mika Chen<span style={{color:"var(--pink)"}}>.</span></h1>
        <p style={{marginTop:18, fontSize:16, lineHeight:1.55, color:"#bcbcbc", maxWidth:460}}>{c.role}</p>
        <div style={{display:"flex", gap:14, alignItems:"center", marginTop:26}}>
          <button className="tap" onClick={onEnter} style={{height:60, padding:"0 30px", border:"none", borderRadius:999, background:"#fff", color:"#0a0a0a", fontFamily:"var(--fd)", fontSize:16, display:"flex", alignItems:"center", gap:10, cursor:"pointer"}}>{c.enter} <D.arrowUR width="22" height="22"/></button>
          <div style={{display:"flex", gap:14, color:"var(--txt-dim)", fontSize:12}}>{c.footL.map((x,i)=><React.Fragment key={i}>{i>0&&<span>·</span>}<span>{x}</span></React.Fragment>)}</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { D, DStar, DTwinkle, DEq, STR, DWORKS, DCATMAP, DSpark, DAvatar, LeftRail, TopBar, RightRail, DashCenter, WorksCenter, PersonaCenter, ConnectCenter, DCover });
