
/* ============ icons.jsx ============ */
// icons.jsx — glyphs, sparkle star, shared atoms
const Ic = {
  home:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M3 10.5 12 3l9 7.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 9.5V20h5v-5.5h4V20h5V9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  works:   (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1"/></svg>,
  user:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2.1"/><path d="M4.5 20c.8-3.8 4-6 7.5-6s6.7 2.2 7.5 6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/></svg>,
  link:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M9 15l6-6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/><path d="M11 6.5l1.4-1.4a4 4 0 0 1 5.6 5.6L16.5 12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/><path d="M13 17.5 11.6 19a4 4 0 0 1-5.6-5.6L7.5 12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/></svg>,
  arrow:   (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  arrowUR: (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  back:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  play:    (p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 5.5v13l11-6.5z"/></svg>,
  pause:   (p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1.4"/><rect x="14" y="5" width="4" height="14" rx="1.4"/></svg>,
  heart:   (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 7.6 3.9 3.9 0 0 1 19 10.6c0 5-7 9.4-7 9.4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
  eye:     (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="2"/></svg>,
  bell:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="2"/></svg>,
  mail:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  github:  (p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.1.63-1.35-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>,
  insta:   (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="18" height="18" rx="5.4" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>,
  spark:   (p)=> <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 0c.7 6.3 4.9 10.6 12 12-7.1 1.4-11.3 5.7-12 12-.7-6.3-4.9-10.6-12-12C7.1 10.6 11.3 6.3 12 0Z"/></svg>,
  pin:     (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="2"/></svg>,
  game:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="2.5" y="7" width="19" height="10" rx="5" stroke="currentColor" strokeWidth="2"/><path d="M7 11v2M6 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="16" cy="11.5" r="1.1" fill="currentColor"/><circle cx="18" cy="13.5" r="1.1" fill="currentColor"/></svg>,
  copy:    (p)=> <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="9" y="9" width="11" height="11" rx="2.6" stroke="currentColor" strokeWidth="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
};

// 8-point sparkle star — Mika's logo. size in px, color css
function Star({size=120, color="var(--pink)", glow=true, className=""}){
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" className={className}
         style={{filter: glow? `drop-shadow(0 0 26px ${color})` : "none", display:"block"}}>
      <path d="M0,-50 C5,-18 18,-5 50,0 C18,5 5,18 0,50 C-5,18 -18,5 -50,0 C-18,-5 -5,-18 0,-50 Z" fill={color}/>
    </svg>
  );
}

// little 4-point twinkle
function Twinkle({size=16, color="#fff"}){
  return <svg width={size} height={size} viewBox="-12 -12 24 24" style={{display:"block"}}>
    <path d="M0,-12 C1.5,-4 4,-1.5 12,0 C4,1.5 1.5,4 0,12 C-1.5,4 -4,1.5 -12,0 C-4,-1.5 -1.5,-4 0,-12Z" fill={color}/>
  </svg>;
}

function Equalizer({color}){
  return <div className="eq" style={{color}}>
    {[0,.15,.3,.45,.2].map((d,i)=><span key={i} style={{animationDelay:`-${d}s`}}/>)}
  </div>;
}

// avatar built on image-slot so user can drop a real photo
function Avatar({id, size=44, ring}){
  return <image-slot id={id} shape="circle"
    style={{width:size, height:size, borderRadius:"50%", flex:"0 0 auto",
            boxShadow: ring? `0 0 0 2px ${ring}` : "0 0 0 1px var(--line)"}}
    placeholder=""></image-slot>;
}

Object.assign(window, { Ic, Star, Twinkle, Equalizer, Avatar });


/* ============ cover.jsx ============ */
// cover.jsx — splash / welcome
function Cover({onEnter}){
  return (
    <div className="screen cover page-anim" style={{background:"#000", display:"flex", flexDirection:"column"}}>
      {/* top label */}
      <div style={{position:"absolute", top:64, left:24, right:24, zIndex:3, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div className="pill" style={{gap:8, color:"#fff", fontFamily:"var(--fd)", fontSize:15, letterSpacing:".02em"}}>
          <span style={{color:"var(--blue)"}}>✦</span> personaWeb
        </div>
        <div className="pill" style={{padding:"7px 12px", border:"1px solid rgba(255,255,255,.18)", color:"#cfcfcf", fontSize:12}}>
          <span className="dot live" style={{background:"var(--green)"}}></span> online
        </div>
      </div>

      {/* star field */}
      <div style={{position:"absolute", inset:0, overflow:"hidden"}}>
        <div style={{position:"absolute", top:"30%", left:"50%", transform:"translate(-50%,-50%)"}}>
          <div style={{animation:"float 6s ease-in-out infinite"}}>
            <div style={{animation:"spin 36s linear infinite"}}><Star size={250} color="var(--pink)" /></div>
          </div>
        </div>
        {/* satellite twinkles */}
        {[[18,"16%",22,"#fff",0],[78,"20%",30,"var(--blue)",.6],[24,"50%",14,"#fff",1.2],[82,"46%",18,"var(--yellow)",.3],[40,"12%",12,"var(--green)",1.6],[64,"54%",12,"#fff",.9]].map(([l,t,s,c,d],i)=>(
          <div key={i} style={{position:"absolute", left:`${l}%`, top:t, animation:`twk 2.6s ease-in-out ${d}s infinite`}}>
            <Twinkle size={s} color={c}/>
          </div>
        ))}
      </div>

      {/* bottom block */}
      <div style={{marginTop:"auto", position:"relative", zIndex:3, padding:"0 26px 40px"}}>
        <div className="eyebrow" style={{color:"var(--blue)", marginBottom:16}}>welcome to my corner of the net</div>
        <h1 className="h-disp" style={{fontSize:56, color:"#fff", textTransform:"uppercase"}}>Mika<br/>Chen<span style={{color:"var(--pink)"}}>.</span></h1>
        <p style={{marginTop:16, fontSize:15, lineHeight:1.5, color:"#b9b9b9", maxWidth:280}}>
          digital illustrator · AI creator · certified game goblin. drawing cyber-cats from a tiny room ✦
        </p>
        <button className="tap" onClick={onEnter} style={{
          marginTop:26, width:"100%", height:62, border:"none", borderRadius:999,
          background:"#fff", color:"#0a0a0a", fontFamily:"var(--fd)", fontSize:17,
          display:"flex", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer"}}>
          step inside <Ic.arrowUR width="22" height="22"/>
        </button>
        <div style={{display:"flex", justifyContent:"center", gap:18, marginTop:18, color:"var(--txt-dim)", fontSize:12}}>
          <span>est. 2019</span><span>·</span><span>made with chaos</span><span>·</span><span>v3.0</span>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { Cover });


/* ============ home.jsx ============ */
// home.jsx — bento dashboard
function MusicCard(){
  const [playing,setPlaying]=React.useState(true);
  const [p,setP]=React.useState(38);
  React.useEffect(()=>{
    if(!playing) return;
    const t=setInterval(()=>setP(v=> v>=100? 0 : v+0.5),320);
    return ()=>clearInterval(t);
  },[playing]);
  const cur="2:"+String(Math.floor(p/100*48)).padStart(2,"0");
  return (
    <div className="card neon-pink tap" style={{padding:16, flex:1, display:"flex", flexDirection:"column", minHeight:248}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>now playing</span>
        <Equalizer color="var(--ink)"/>
      </div>
      <image-slot id="mika-album" shape="rounded" radius="16"
        style={{width:"100%", aspectRatio:"1/1", margin:"12px 0 12px", borderRadius:16, boxShadow:"0 8px 20px -8px rgba(0,0,0,.5)"}}
        placeholder="album"></image-slot>
      <div style={{fontFamily:"var(--fd)", fontSize:17, lineHeight:1.05, color:"var(--ink)"}}>NEON DRIFT</div>
      <div style={{fontSize:12.5, fontWeight:600, color:"rgba(11,11,11,.62)", marginTop:2}}>AKIRA — midnight static</div>
      <div style={{marginTop:"auto", paddingTop:12}}>
        <div style={{height:5, borderRadius:3, background:"rgba(11,11,11,.22)", overflow:"hidden"}}>
          <div style={{height:"100%", width:p+"%", background:"var(--ink)", borderRadius:3}}></div>
        </div>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:9}}>
          <span style={{fontSize:11, fontWeight:700, color:"rgba(11,11,11,.6)"}}>{cur}</span>
          <button onClick={()=>setPlaying(x=>!x)} className="tap" style={{width:34, height:34, borderRadius:"50%", border:"none", background:"var(--ink)", color:"var(--pink)", display:"grid", placeItems:"center", cursor:"pointer"}}>
            {playing? <Ic.pause width="16" height="16"/> : <Ic.play width="16" height="16"/>}
          </button>
          <span style={{fontSize:11, fontWeight:700, color:"rgba(11,11,11,.6)"}}>-0:48</span>
        </div>
      </div>
    </div>
  );
}

function Spark({color}){
  return <svg viewBox="0 0 120 44" width="100%" height="40" preserveAspectRatio="none" style={{display:"block"}}>
    <polyline points="0,34 14,30 26,32 38,20 50,24 62,10 74,16 86,6 98,12 110,4 120,8" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function Home({setPage}){
  return (
    <div className="screen page-anim">
      {/* header */}
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18}}>
        <div>
          <div className="eyebrow" style={{marginBottom:7, whiteSpace:"nowrap"}}>thu · 23:14 · taipei</div>
          <h1 className="h-disp" style={{fontSize:34, color:"#fff"}}>Hi, I'm<br/>Mika <span style={{color:"var(--blue)"}}>✦</span></h1>
        </div>
        <div style={{display:"flex", gap:10, alignItems:"center"}}>
          <button className="tap" onClick={()=>setPage("connect")} style={{width:42, height:42, borderRadius:"50%", border:"1px solid var(--line)", background:"var(--card)", color:"#fff", display:"grid", placeItems:"center"}}>
            <Ic.bell width="20" height="20"/>
            <span style={{position:"absolute", marginTop:-26, marginLeft:14, width:8, height:8, borderRadius:"50%", background:"var(--pink)"}}></span>
          </button>
          <div className="tap" onClick={()=>setPage("profile")}><Avatar id="mika-face" size={46} ring="var(--blue)"/></div>
        </div>
      </div>

      {/* vibe meter */}
      <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:14}}>
        <span style={{fontFamily:"var(--fd)", fontSize:20, color:"#fff"}}>92%</span>
        <div style={{flex:1}}>
          <div className="eyebrow" style={{marginBottom:5, fontSize:10}}>today's vibe · feral but functional</div>
          <div style={{height:6, borderRadius:4, background:"var(--card-2)", overflow:"hidden"}}>
            <div style={{height:"100%", width:"92%", borderRadius:4, background:"linear-gradient(90deg,var(--blue),var(--green))"}}></div>
          </div>
        </div>
      </div>

      {/* NOW status — big blue */}
      <div className="card neon-blue tap" style={{padding:18, marginBottom:11}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
          <div>
            <div className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>currently</div>
            <div style={{fontFamily:"var(--fd)", fontSize:22, color:"var(--ink)", marginTop:6, lineHeight:1.05}}>Illustrating ✦<br/>Chapter 7 cover</div>
          </div>
          <div style={{animation:"spin 14s linear infinite"}}><Star size={48} color="var(--ink)" glow={false}/></div>
        </div>
        <div style={{display:"flex", gap:6, marginTop:14, alignItems:"center"}}>
          {[1,1,1,1,0,0,0].map((f,i)=><span key={i} style={{flex:1, height:6, borderRadius:3, background: f? "var(--ink)":"rgba(11,11,11,.25)"}}></span>)}
          <span style={{fontSize:12, fontWeight:700, color:"var(--ink)", marginLeft:4}}>60%</span>
        </div>
      </div>

      {/* row: music | (latest work + stat) */}
      <div className="row" style={{marginBottom:11}}>
        <MusicCard/>
        <div className="col" style={{flex:1}}>
          {/* latest work — green */}
          <div className="card neon-green tap" onClick={()=>setPage("works")} style={{padding:14, flex:1, display:"flex", flexDirection:"column"}}>
            <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>latest drop</span>
            <image-slot id="mika-latest" shape="rounded" radius="13"
              style={{width:"100%", aspectRatio:"3/2", margin:"9px 0", borderRadius:13}}
              placeholder="art"></image-slot>
            <div style={{fontFamily:"var(--fd)", fontSize:14, color:"var(--ink)", lineHeight:1}}>Cyber-cat #07</div>
            <div style={{display:"flex", gap:10, marginTop:6, fontSize:11, fontWeight:700, color:"rgba(11,11,11,.62)"}}>
              <span style={{display:"flex", gap:3, alignItems:"center"}}><Ic.heart width="13" height="13"/> 2.4k</span>
              <span style={{display:"flex", gap:3, alignItems:"center"}}><Ic.eye width="13" height="13"/> 18k</span>
            </div>
          </div>
          {/* visitors — yellow */}
          <div className="card neon-yellow" style={{padding:14}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
              <span className="eyebrow" style={{color:"rgba(11,11,11,.6)"}}>visitors</span>
              <span style={{fontFamily:"var(--fd)", fontSize:18, color:"var(--ink)"}}>1.3k</span>
            </div>
            <div style={{marginTop:6}}><Spark color="var(--ink)"/></div>
            <div style={{fontSize:11, fontWeight:700, color:"rgba(11,11,11,.62)"}}>+22% this week</div>
          </div>
        </div>
      </div>

      {/* mini blog / notes */}
      <div className="card tap" onClick={()=>setPage("profile")} style={{padding:16, marginBottom:11, border:"1px solid var(--line)"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:9}}>
          <span className="eyebrow" style={{color:"var(--pink)"}}>✦ from the brain</span>
          <span style={{fontSize:11, color:"var(--txt-dim)", fontWeight:600}}>2h ago</span>
        </div>
        <p style={{fontSize:14.5, lineHeight:1.5, color:"#e8e8e8"}}>
          started a new AI brush set today and it's <span style={{color:"var(--green)"}}>unreasonably</span> good at fur. cyber-cats about to get so fluffy. dropping the pack this weekend 🐾
        </p>
        <div style={{display:"flex", gap:8, marginTop:12}}>
          {["#aiart","#wip","#brushes"].map(t=><span key={t} style={{fontSize:12, fontWeight:600, color:"var(--blue)"}}>{t}</span>)}
        </div>
      </div>

      {/* whats new pill */}
      <button onClick={()=>setPage("connect")} className="tap" style={{width:"100%", height:56, borderRadius:999, border:"1px solid var(--line)", background:"var(--card)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 8px 0 22px", cursor:"pointer"}}>
        <span style={{fontWeight:600, fontSize:15}}>what's new <span style={{color:"var(--pink)"}}>(3)</span></span>
        <span style={{width:42, height:42, borderRadius:"50%", background:"#fff", color:"#0a0a0a", display:"grid", placeItems:"center"}}><Ic.arrow width="20" height="20"/></span>
      </button>
    </div>
  );
}
Object.assign(window, { Home });


/* ============ profile.jsx ============ */
// profile.jsx — persona profile
function StatBox({n,l,c}){
  return <div style={{flex:1, textAlign:"center"}}>
    <div style={{fontFamily:"var(--fd)", fontSize:22, color:c||"#fff"}}>{n}</div>
    <div style={{fontSize:11, fontWeight:600, color:"var(--txt-dim)", marginTop:2}}>{l}</div>
  </div>;
}
function NowCard({label,val,color,icon:I}){
  return <div className="card" style={{padding:13, flex:1, border:"1px solid var(--line)", display:"flex", flexDirection:"column", gap:8, minWidth:0}}>
    <div style={{width:32, height:32, borderRadius:10, background:color, color:"var(--ink)", display:"grid", placeItems:"center"}}><I width="18" height="18"/></div>
    <div style={{minWidth:0}}>
      <div className="eyebrow" style={{fontSize:9.5}}>{label}</div>
      <div style={{fontSize:13.5, fontWeight:600, color:"#fff", marginTop:3, lineHeight:1.2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{val}</div>
    </div>
  </div>;
}

function Profile({setPage}){
  const tags=[["illustrator","var(--pink)"],["AI artist","var(--blue)"],["gamer","var(--green)"],["designer","var(--yellow)"],["gen z","#fff"],["chaos goblin","var(--pink)"]];
  const tools=["Procreate","Blender","Figma","Aseprite","ComfyUI","Photoshop"];
  const skills=[["Illustration",94,"var(--pink)"],["AI / generative",88,"var(--blue)"],["Pixel & game art",76,"var(--green)"],["UI / design",70,"var(--yellow)"]];
  return (
    <div className="screen page-anim">
      {/* hero */}
      <div style={{display:"flex", alignItems:"center", gap:14, marginBottom:16}}>
        <Avatar id="mika-face" size={78} ring="var(--pink)"/>
        <div style={{flex:1, minWidth:0}}>
          <h1 className="h-disp" style={{fontSize:27, color:"#fff", lineHeight:1}}>Mika Chen</h1>
          <div style={{fontSize:13.5, color:"var(--blue)", fontWeight:600, marginTop:4}}>@mika.draws</div>
          <div className="pill" style={{marginTop:8, padding:"5px 11px", background:"rgba(61,245,122,.12)", color:"var(--green)", fontSize:12}}>
            <span className="dot live" style={{background:"var(--green)"}}></span> open for commissions
          </div>
        </div>
      </div>

      {/* bio */}
      <p style={{fontSize:14.5, lineHeight:1.55, color:"#cfcfcf", marginBottom:14}}>
        21 · drawing cyber-cats & dreamscapes from a tiny room in Taipei. i make AI-assisted art, tiny games and the occasional cursed sticker pack.
      </p>

      {/* stats */}
      <div className="card" style={{display:"flex", padding:"16px 8px", marginBottom:16, border:"1px solid var(--line)"}}>
        <StatBox n="24.8k" l="followers" c="var(--pink)"/>
        <div style={{width:1, background:"var(--line)"}}></div>
        <StatBox n="132" l="works" c="var(--blue)"/>
        <div style={{width:1, background:"var(--line)"}}></div>
        <StatBox n="2019" l="since" c="var(--green)"/>
      </div>

      {/* tags */}
      <div className="eyebrow" style={{marginBottom:10}}>the vibe</div>
      <div style={{display:"flex", flexWrap:"wrap", gap:8, marginBottom:20}}>
        {tags.map(([t,c])=>(
          <span key={t} className="pill" style={{padding:"8px 14px", border:`1.5px solid ${c}`, color:c, fontSize:13}}>{t}</span>
        ))}
      </div>

      {/* currently */}
      <div className="eyebrow" style={{marginBottom:10}}>currently</div>
      <div className="row" style={{marginBottom:11}}>
        <NowCard label="playing" val="Silksong" color="var(--green)" icon={Ic.game}/>
        <NowCard label="listening" val="midnight static" color="var(--pink)" icon={Ic.play}/>
        <NowCard label="based in" val="Taipei" color="var(--blue)" icon={Ic.pin}/>
      </div>

      {/* toolbox */}
      <div className="card neon-yellow" style={{padding:16, marginBottom:20}}>
        <div className="eyebrow" style={{color:"rgba(11,11,11,.6)", marginBottom:11}}>the toolbox ✦</div>
        <div style={{display:"flex", flexWrap:"wrap", gap:7}}>
          {tools.map(t=><span key={t} style={{padding:"7px 13px", borderRadius:999, background:"var(--ink)", color:"var(--yellow)", fontSize:12.5, fontWeight:600}}>{t}</span>)}
        </div>
      </div>

      {/* skills */}
      <div className="eyebrow" style={{marginBottom:12}}>what i'm good at</div>
      <div className="col" style={{gap:14, marginBottom:22}}>
        {skills.map(([s,v,c])=>(
          <div key={s}>
            <div style={{display:"flex", justifyContent:"space-between", marginBottom:6}}>
              <span style={{fontSize:13.5, fontWeight:600, color:"#eee"}}>{s}</span>
              <span style={{fontSize:12.5, fontWeight:700, color:c}}>{v}%</span>
            </div>
            <div style={{height:7, borderRadius:4, background:"var(--card-2)", overflow:"hidden"}}>
              <div style={{height:"100%", width:v+"%", borderRadius:4, background:c}}></div>
            </div>
          </div>
        ))}
      </div>

      {/* commission CTA */}
      <button onClick={()=>setPage("connect")} className="tap card neon-pink" style={{width:"100%", padding:"18px 20px", border:"none", display:"flex", justifyContent:"space-between", alignItems:"center", cursor:"pointer", textAlign:"left"}}>
        <div>
          <div style={{fontFamily:"var(--fd)", fontSize:18, color:"var(--ink)"}}>Commission me ✦</div>
          <div style={{fontSize:12.5, fontWeight:600, color:"rgba(11,11,11,.62)", marginTop:3}}>slots open · from $80</div>
        </div>
        <span style={{width:46, height:46, borderRadius:"50%", background:"var(--ink)", color:"var(--pink)", display:"grid", placeItems:"center"}}><Ic.arrowUR width="22" height="22"/></span>
      </button>
    </div>
  );
}
Object.assign(window, { Profile });


/* ============ works.jsx ============ */
// works.jsx — projects gallery + detail sheet
const WORKS=[
  {id:"w1", t:"Cyber-Cats", cat:"Art", c:"var(--pink)", span:2, ar:"16/10", likes:"2.4k", views:"18k", tag:"illustration series", desc:"An ongoing series of neon street-cats living in a rain-soaked megacity. 24 pieces and counting — painted in Procreate with a custom AI fur brush."},
  {id:"w2", t:"Dreamcore Diner", cat:"Design", c:"var(--blue)", span:1, ar:"1/1", likes:"1.1k", views:"9.3k", tag:"indie game art", desc:"Full art direction & key frames for a cozy-horror visual novel. Backgrounds, UI, and a very haunted milkshake."},
  {id:"w3", t:"neon.css", cat:"Code", c:"var(--green)", span:1, ar:"1/1", likes:"864", views:"12k", tag:"open-source toy", desc:"A tiny CSS library of glowing, animated gradient borders. One class, infinite vibes. ~400 stars on GitHub."},
  {id:"w4", t:"Sticker Pack v3", cat:"Art", c:"var(--yellow)", span:1, ar:"3/4", likes:"3.2k", views:"22k", tag:"cursed stickers", desc:"48 chaotic die-cut stickers. Goblins, blobs, and one suspiciously legal-looking frog."},
  {id:"w5", t:"AI Portrait Lab", cat:"Code", c:"var(--pink)", span:1, ar:"3/4", likes:"1.7k", views:"15k", tag:"web tool", desc:"A browser tool that turns a selfie into 6 painted styles. Built with a ComfyUI pipeline + a little React front-end."},
  {id:"w6", t:"Zine — GLITCH", cat:"Design", c:"var(--blue)", span:2, ar:"16/9", likes:"940", views:"7.8k", tag:"print zine", desc:"A 32-page risograph zine about digital decay. Sold out twice. Reprint when i feel like it."},
  {id:"w7", t:"Pixel Familiars", cat:"Art", c:"var(--green)", span:1, ar:"1/1", likes:"1.9k", views:"14k", tag:"pixel art", desc:"Tiny animated companions for your desktop. Each one has a personality and zero respect for your deadlines."},
  {id:"w8", t:"Moodboard 404", cat:"Design", c:"var(--yellow)", span:1, ar:"1/1", likes:"720", views:"6.1k", tag:"web experiment", desc:"A generative moodboard that builds itself from whatever you're feeling. Mostly builds chaos."},
];
const CATS=["All","Art","Design","Code"];

function WorkCard({w, onOpen}){
  return (
    <div className="card tap" onClick={()=>onOpen(w)} style={{gridColumn: w.span===2?"span 2":"span 1", border:"1px solid var(--line)", display:"flex", flexDirection:"column"}}>
      <div style={{position:"relative"}}>
        <image-slot id={"sl-"+w.id} shape="rounded" radius="0"
          style={{width:"100%", aspectRatio:w.ar, borderRadius:0}}
          placeholder={w.t}></image-slot>
        <span className="pill" style={{position:"absolute", top:9, left:9, padding:"5px 11px", background:w.c, color:"var(--ink)", fontSize:11, fontWeight:700}}>{w.cat}</span>
      </div>
      <div style={{padding:"11px 13px 13px"}}>
        <div style={{fontFamily:"var(--fd)", fontSize:15, color:"#fff", lineHeight:1}}>{w.t}</div>
        <div style={{fontSize:11.5, color:"var(--txt-dim)", marginTop:4, fontWeight:600}}>{w.tag}</div>
        <div style={{display:"flex", gap:12, marginTop:9, fontSize:11, fontWeight:700, color:"var(--txt-dim)"}}>
          <span style={{display:"flex", gap:4, alignItems:"center"}}><Ic.heart width="13" height="13"/> {w.likes}</span>
          <span style={{display:"flex", gap:4, alignItems:"center"}}><Ic.eye width="13" height="13"/> {w.views}</span>
        </div>
      </div>
    </div>
  );
}

function WorkSheet({w, onClose}){
  const [up,setUp]=React.useState(false);
  React.useEffect(()=>{ const r=requestAnimationFrame(()=>setUp(true)); return ()=>cancelAnimationFrame(r); },[]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e=>e.stopPropagation()} style={{paddingBottom:30, transform: up?"translateY(0)":"translateY(100%)"}}>
        <div style={{position:"relative"}}>
          <image-slot id={"sl-"+w.id} shape="rounded" radius="0"
            style={{width:"100%", aspectRatio:"16/11", borderRadius:"30px 30px 0 0"}}
            placeholder={w.t}></image-slot>
          <button onClick={onClose} className="tap" style={{position:"absolute", top:14, right:14, width:38, height:38, borderRadius:"50%", border:"none", background:"rgba(10,10,10,.55)", backdropFilter:"blur(8px)", color:"#fff", fontSize:20, cursor:"pointer", lineHeight:1}}>×</button>
          <span className="pill" style={{position:"absolute", top:16, left:16, padding:"6px 13px", background:w.c, color:"var(--ink)", fontSize:12, fontWeight:700}}>{w.cat}</span>
        </div>
        <div style={{padding:"20px 22px 0"}}>
          <h2 className="h-disp" style={{fontSize:30, color:"#fff"}}>{w.t}</h2>
          <div style={{fontSize:13, color:w.c, fontWeight:600, marginTop:6}}>{w.tag}</div>
          <p style={{fontSize:14.5, lineHeight:1.6, color:"#cfcfcf", marginTop:14}}>{w.desc}</p>
          <div style={{display:"flex", gap:20, marginTop:18}}>
            <div><div style={{fontFamily:"var(--fd)", fontSize:20, color:"#fff"}}>{w.likes}</div><div style={{fontSize:11, color:"var(--txt-dim)", fontWeight:600}}>likes</div></div>
            <div><div style={{fontFamily:"var(--fd)", fontSize:20, color:"#fff"}}>{w.views}</div><div style={{fontSize:11, color:"var(--txt-dim)", fontWeight:600}}>views</div></div>
          </div>
          <button className="tap card" style={{width:"100%", marginTop:20, padding:"16px", border:"none", background:"#fff", color:"#0a0a0a", borderRadius:999, fontFamily:"var(--fd)", fontSize:15, display:"flex", justifyContent:"center", gap:9, alignItems:"center", cursor:"pointer"}}>
            view full project <Ic.arrowUR width="20" height="20"/>
          </button>
        </div>
      </div>
    </div>
  );
}

function Works(){
  const [cat,setCat]=React.useState("All");
  const [open,setOpen]=React.useState(null);
  const list=cat==="All"? WORKS : WORKS.filter(w=>w.cat===cat);
  return (
    <div className="screen page-anim">
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:16}}>
        <h1 className="h-disp" style={{fontSize:34, color:"#fff"}}>Works<span style={{color:"var(--green)"}}>.</span></h1>
        <span style={{fontSize:12.5, color:"var(--txt-dim)", fontWeight:600, paddingBottom:6}}>{WORKS.length} pieces</span>
      </div>

      {/* filters */}
      <div style={{display:"flex", gap:8, marginBottom:16, overflowX:"auto", paddingBottom:2, scrollbarWidth:"none"}}>
        {CATS.map(c=><button key={c} className={"chip"+(c===cat?" on":"")} onClick={()=>setCat(c)}>{c}</button>)}
      </div>

      {/* bento grid */}
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:11, alignItems:"start"}}>
        {list.map(w=><WorkCard key={w.id} w={w} onOpen={setOpen}/>)}
      </div>

      {open && <WorkSheet w={open} onClose={()=>setOpen(null)}/>}
    </div>
  );
}
Object.assign(window, { Works });


/* ============ connect.jsx ============ */
// connect.jsx — links & contact
function LinkBlock({icon:I, label, handle, color, href, big}){
  const dark = color!=="var(--card)";
  const ink = dark? "var(--ink)":"#fff";
  return (
    <a href={href} target="_blank" rel="noreferrer" className="tap card" style={{
      display:"flex", alignItems:"center", gap:14, padding: big?"20px":"17px 18px",
      background:color, textDecoration:"none", border: dark?"none":"1px solid var(--line)"}}>
      <span style={{width:big?52:46, height:big?52:46, borderRadius:16, flex:"0 0 auto",
        background: dark?"rgba(11,11,11,.14)":"var(--card-2)", color:ink, display:"grid", placeItems:"center"}}>
        <I width={big?26:24} height={big?26:24}/>
      </span>
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontFamily:"var(--fd)", fontSize:big?19:16, color:ink, lineHeight:1}}>{label}</div>
        <div style={{fontSize:12.5, fontWeight:600, color: dark?"rgba(11,11,11,.6)":"var(--txt-dim)", marginTop:4, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{handle}</div>
      </div>
      <span style={{color:ink, opacity:.85}}><Ic.arrowUR width="22" height="22"/></span>
    </a>
  );
}

function Connect({setPage}){
  const [copied,setCopied]=React.useState(false);
  const copy=()=>{ navigator.clipboard?.writeText("hey@mika.exe").catch(()=>{}); setCopied(true); setTimeout(()=>setCopied(false),1600); };
  return (
    <div className="screen page-anim">
      <h1 className="h-disp" style={{fontSize:34, color:"#fff", marginBottom:4}}>Let's<br/>connect <span style={{color:"var(--blue)"}}>✦</span></h1>
      <p style={{fontSize:14, color:"var(--txt-dim)", marginBottom:20}}>find me across the net or just say hi 👋</p>

      {/* commission status banner */}
      <div className="card neon-green" style={{padding:18, marginBottom:18, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div>
          <div className="pill" style={{padding:0, color:"var(--ink)", fontSize:12, marginBottom:6}}><span className="dot live" style={{background:"var(--ink)"}}></span> commissions OPEN</div>
          <div style={{fontFamily:"var(--fd)", fontSize:18, color:"var(--ink)", lineHeight:1.05}}>3 slots left<br/>this month</div>
        </div>
        <div style={{animation:"float 5s ease-in-out infinite"}}><Star size={56} color="var(--ink)" glow={false}/></div>
      </div>

      {/* link blocks */}
      <div className="col" style={{gap:11, marginBottom:18}}>
        <LinkBlock icon={Ic.insta} label="Instagram" handle="@mika.draws · 24.8k" color="var(--pink)" href="https://instagram.com" big/>
        <LinkBlock icon={Ic.github} label="GitHub" handle="@mika-chen · 14 repos" color="var(--card)" href="https://github.com"/>
        <LinkBlock icon={Ic.mail} label="Email" handle="hey@mika.exe" color="var(--blue)" href="mailto:hey@mika.exe"/>
      </div>

      {/* copy email row */}
      <button onClick={copy} className="tap" style={{width:"100%", height:54, borderRadius:999, border:"1px dashed var(--line)", background:"transparent", color: copied?"var(--green)":"#cfcfcf", display:"flex", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer", fontSize:14, fontWeight:600, marginBottom:24}}>
        <Ic.copy width="18" height="18"/> {copied? "copied! ✦" : "copy hey@mika.exe"}
      </button>

      {/* guestbook / mood */}
      <div className="eyebrow" style={{marginBottom:11}}>before you go ✦</div>
      <div className="card neon-yellow" style={{padding:18, marginBottom:14}}>
        <div style={{fontFamily:"var(--fd)", fontSize:17, color:"var(--ink)", marginBottom:6}}>sign the guestbook</div>
        <p style={{fontSize:13, fontWeight:600, color:"rgba(11,11,11,.65)", marginBottom:13}}>leave a doodle or a hello — the wall updates live ✏️</p>
        <div style={{display:"flex", gap:8}}>
          <input placeholder="say something nice…" style={{flex:1, height:46, borderRadius:14, border:"none", background:"var(--ink)", color:"#fff", padding:"0 15px", fontFamily:"var(--fu)", fontSize:13.5, outline:"none"}}/>
          <button className="tap" style={{width:46, height:46, borderRadius:14, border:"none", background:"var(--ink)", color:"var(--yellow)", display:"grid", placeItems:"center", cursor:"pointer"}}><Ic.arrow width="20" height="20"/></button>
        </div>
      </div>

      {/* footer */}
      <div style={{textAlign:"center", padding:"22px 0 6px"}}>
        <div onClick={()=>setPage("cover")} className="tap" style={{display:"inline-flex", alignItems:"center", gap:8, fontFamily:"var(--fd)", fontSize:14, color:"#fff"}}>
          <span style={{color:"var(--pink)"}}>✦</span> made by Mika
        </div>
        <div style={{fontSize:11, color:"var(--txt-dim)", marginTop:6}}>personaWeb · v3.0 · 2026</div>
      </div>
    </div>
  );
}
Object.assign(window, { Connect });

