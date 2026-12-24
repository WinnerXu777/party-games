/* The picture on a game's tile, shared by the home page and the lobby:
     <link rel="stylesheet" href="lobby/tiles.css">  <script src="lobby/tiles.js"></script>
     PGTiles.art(game, base)        // markup for the square picture: its cover image, else its drawn cover, else its theme colours and name. base: "" on the home page, "../" in the lobby
     PGTiles.played(id)  PGTiles.recent()      // the last four games played on this phone, newest first */
(() => {
  "use strict";
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const nm=g=>window.PGLang?PGLang.gameName(g):g.name;
  /* ---------- shared pieces ---------- */
  const RING=[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[5,2],[5,3],[4,3],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1]];
  const HEAD=[0,0,0,0,0,90,90,90,180,180,180,180,180,270,270,270];
  const CAM=[
    {c:"#E63946",fur:"#E2B77C",f2:"#C99A5E",ln:"#8A6238",tr:"#fff"},
    {c:"#2F6FED",fur:"#E2B77C",f2:"#C99A5E",ln:"#8A6238",tr:"#fff"},
    {c:"#1FA971",fur:"#E2B77C",f2:"#C99A5E",ln:"#8A6238",tr:"#fff"},
    {c:"#8E44AD",fur:"#E2B77C",f2:"#C99A5E",ln:"#8A6238",tr:"#fff"},
    {c:"#F2B705",fur:"#E2B77C",f2:"#C99A5E",ln:"#8A6238",tr:"#fff"},
    {c:"#2E3140",fur:"#4A4E5E",f2:"#353846",ln:"#20232E",tr:"#C9CEDA",g:"☾",bb:"#C9CEDA",bf:"#20232E"},
    {c:"#E9D9A6",fur:"#FCFBF8",f2:"#E6E9EF",ln:"#8F98AB",tr:"#fff",g:"☀",bb:"#E9D9A6",bf:"#6B5316"}
  ];
  const camel=i=>{const c=CAM[i];return `<svg viewBox="0 0 128 72" aria-hidden="true">
    <ellipse cx="40" cy="9" rx="9" ry="5" fill="${c.f2}"/><ellipse cx="84" cy="9" rx="9" ry="5" fill="${c.f2}"/><ellipse cx="40" cy="63" rx="9" ry="5" fill="${c.f2}"/><ellipse cx="84" cy="63" rx="9" ry="5" fill="${c.f2}"/>
    <path d="M16 31 C5 27 2 40 9 44 C14 42 16 40 16 38Z" fill="${c.f2}" stroke="${c.ln}" stroke-width="2.4"/>
    <ellipse cx="58" cy="36" rx="44" ry="25" fill="${c.fur}" stroke="${c.ln}" stroke-width="3"/>
    <rect x="36" y="13" width="38" height="46" rx="10" fill="${c.c}" stroke="${c.tr}" stroke-width="2.6"/>
    <ellipse cx="97" cy="36" rx="13" ry="12" fill="${c.fur}" stroke="${c.ln}" stroke-width="3"/>
    <ellipse cx="111" cy="36" rx="14" ry="11.5" fill="${c.fur}" stroke="${c.ln}" stroke-width="3"/>
    <ellipse cx="121" cy="36" rx="7" ry="7.5" fill="${i===6?"#EEF0F4":"#F3DDB6"}" stroke="${c.ln}" stroke-width="2"/>
    <path d="M106 25 V47" stroke="${c.c}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="113" cy="28" r="2.3" fill="#1B2333"/><circle cx="113" cy="44" r="2.3" fill="#1B2333"/></svg>`};

  /* ---------- the big covers ---------- */
  function derbyArt(){
    const S=12, st={2:[0],3:[1,2],6:[4],12:[5,3],15:[6]};
    let h=`<div class="sun"></div><h3 class="ttl" aria-hidden="true">Dune Derby</h3><div class="mb">`;
    RING.forEach(([c,r])=>{h+=`<div class="cell${(c+r)%2?" b":""}" style="left:${c*S}cqw;top:${r*S}cqw"><i></i></div>`});
    h+=`<div class="fl"></div><div class="isl"><i></i></div>`;
    Object.entries(st).forEach(([p,stack])=>stack.forEach((cam,l)=>{
      const [c,r]=RING[p-1], rot=HEAD[p-1]+(cam>4?180:0), x=(c+.5)*S-5.5+l*.6, y=(r+.5)*S-5.5-l*1.3;
      h+=`<div class="cm" style="left:${x}cqw;top:${y}cqw;z-index:${5+l};--bb:${CAM[cam].bb||"#fff"};--bf:${CAM[cam].bf||CAM[cam].c}"><div style="width:100%;transform:rotate(${rot}deg)">${camel(cam)}</div><b>${CAM[cam].g||cam+1}</b></div>`;
    }));
    return h+`</div>`;
  }
  const c24Art=()=>`<div class="lines"></div><div class="marg"></div>
    <i class="hole" style="top:12cqw"></i><i class="hole" style="top:34cqw"></i><i class="hole" style="top:56cqw"></i>
    <h3 class="ttl" aria-hidden="true">Calculate 24</h3>
    <div class="nums"><b>3</b><b>3</b><b>8</b><b>8</b></div>
    <div class="eq">8 ÷ (3 − 8 ÷ 3) = <em>24</em></div>
    <svg class="star" viewBox="0 0 40 40"><path d="M20 2l5.4 12.2 13.2 1.2-10 8.8 3 13-11.6-7-11.6 7 3-13-10-8.8 13.2-1.2z" fill="#FFD84D" stroke="#E0A800" stroke-width="2" stroke-linejoin="round"/></svg>
    <svg class="pen" viewBox="0 0 200 30"><path d="M4 15 L26 5 H186 a8 8 0 0 1 0 20 H26Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M4 15 L26 5 V25Z" fill="#F4D9B0" stroke="#C99A00" stroke-width="2"/><path d="M4 15 L12 11.5 V18.5Z" fill="#4B5563"/><rect x="170" y="5" width="16" height="20" fill="#F29BB0"/></svg>
    <div class="tag">Make 24 from four numbers.</div>`;

  /* ---------- the small covers (own palette, font, drawing) ---------- */
  const T=(t,css)=>`<h3 class="ttl" aria-hidden="true" style="${css}">${t}</h3>`;
  const SM={
    manor:{bg:"linear-gradient(#1B1215,#3A1620 72%,#5A1E22)",art:()=>`<svg class="fill" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice"><circle cx="78" cy="24" r="9" fill="#F4EBD9"/><g fill="#0E0709"><path d="M14 66q18-3 36-17 18 14 36 17-4 3-9 4v26H23V70q-6 0-9-4z"/><path d="M30 54q20-2 20-18 0 16 20 18-5 4-20 3-15 1-20-3z" opacity=".9"/></g><g fill="#D9A441"><rect x="30" y="76" width="6" height="9" rx="3"/><rect x="47" y="72" width="6" height="12" rx="3"/><rect x="64" y="76" width="6" height="9" rx="3"/></g><g><path d="M20 68v6M80 68v6" stroke="#8A1C1C" stroke-width=".8"/><ellipse cx="20" cy="78" rx="4" ry="5" fill="#C63B3B"/><ellipse cx="80" cy="78" rx="4" ry="5" fill="#C63B3B"/></g><path d="M0 94q20-5 40 0t40 0 20-2v8H0z" fill="#F4EBD9" opacity=".12"/></svg>`+T("子夜深宅","font:400 17cqw/1 'Ma Shan Zheng';color:#F4EBD9;letter-spacing:.06em")+`<span style="position:absolute;left:6cqw;top:21cqw;font:italic 5.6cqw 'Crimson Pro',serif;color:#D9A441;letter-spacing:.1em">Midnight Manor</span>`},    odd:{bg:"#0F2A33",art:()=>{let d="";for(let r=0;r<3;r++)for(let c=0;c<3;c++){const odd=r===1&&c===2;d+=`<circle cx="${30+c*20}" cy="${52+r*17}" r="6.5" fill="${odd?"#FFB347":"#1E5560"}"/>`}return `<svg class="fill" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice"><circle cx="70" cy="69" r="13" fill="none" stroke="#FFB34766" stroke-width="1.5"/>${d}</svg>`+T("Odd One Out","font:400 15cqw/1 'Permanent Marker';color:#FFE9B8")}},
    wolf:{bg:"linear-gradient(#1B1B4B,#3A2F7A)",art:()=>`<svg class="fill" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice"><circle cx="72" cy="38" r="14" fill="#F4EFD0"/><circle cx="77" cy="34" r="12" fill="#2A2766"/><g fill="#0C0C26"><path d="M0 100V78l10-24 10 24 6-14 8 20 9-26 10 30 8-18 9 22 10-16 10 26 10-30V100z"/></g></svg>`+T("Werewolf Night","font:800 12.5cqw/1 Cinzel;color:#E9E4FF")},
    m24:{bg:"#F4FBFF",art:()=>`<svg class="fill" viewBox="0 0 100 100"><defs><pattern id="gp" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#C5DDF2" stroke-width=".6"/></pattern></defs><rect width="100" height="100" fill="url(#gp)"/><g stroke="#FF6B6B" stroke-width="2.4" stroke-linecap="round"><path d="M6 66H26"/><path d="M10 74H34"/><path d="M6 82H22"/></g><text x="38" y="88" font-family="Caveat" font-weight="700" font-size="50" fill="#2B5BD7">24</text><circle cx="82" cy="36" r="9" fill="none" stroke="#2B5BD7" stroke-width="2"/><path d="M82 36V30M82 36l4 2" stroke="#2B5BD7" stroke-width="2" stroke-linecap="round"/></svg>`+T("Make 24 Race","font:700 17cqw/.9 Caveat;color:#2B5BD7")},
    dice:{bg:"radial-gradient(circle at 50% 60%,#2F7A55,#1F5B3F 70%)",art:()=>{const die=(x,y,r,p)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-13" y="-13" width="26" height="26" rx="5" fill="#fff"/>${p.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.6" fill="#1B2333"/>`).join("")}</g>`;return `<svg class="fill" viewBox="0 0 100 100">${die(36,72,-12,[[-6,-6],[6,6],[0,0],[-6,6],[6,-6]])}${die(68,66,14,[[-6,-6],[6,6],[0,0]])}</svg>`+T("Liar's Dice","font:400 15cqw/1 Rye;color:#F4D58D")}},
    spies:{bg:"#E6CC9A",art:()=>{let d="";for(let r=0;r<3;r++)for(let c=0;c<3;c++){d+=`<rect x="${14+c*24}" y="${46+r*16}" width="21" height="13" rx="2" fill="${(r+c)%4===0?"#C23B3B":(r+c)%3===0?"#2E5E9E":"#FBF3DF"}" stroke="#3A2A14" stroke-width=".8"/>`}return `<svg class="fill" viewBox="0 0 100 100">${d}<g transform="rotate(-14 72 30)"><rect x="46" y="22" width="48" height="16" rx="2" fill="none" stroke="#C23B3B" stroke-width="2"/><text x="70" y="34" text-anchor="middle" font-family="Special Elite" font-size="9" fill="#C23B3B">SECRET</text></g></svg>`+T("Word Grid Spies","font:400 12.5cqw/1 'Special Elite';color:#3A2A14")}},
    char:{bg:"repeating-linear-gradient(90deg,#8E1F2F 0 7%,#A62A3B 7% 14%)",art:()=>`<svg class="fill" viewBox="0 0 100 100"><path d="M0 0H100V12Q50 22 0 12Z" fill="#6E1523"/><g fill="#F7DD9A"><circle cx="50" cy="66" r="21"/></g><path d="M38 60q3-4 6 0M56 60q3-4 6 0" stroke="#8E1F2F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M38 70q12 14 24 0" stroke="#8E1F2F" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`+T("Pass the Charades","font:400 13cqw/1 'Abril Fatface';color:#F7DD9A")},
    doodle:{bg:"#C8A27A",art:()=>`<svg class="fill" viewBox="0 0 100 100"><g fill="none" stroke-linecap="round" stroke-width="3.2"><path d="M12 70q10-22 20 0t20 0 20 0 14-8" stroke="#E55D4F"/><path d="M14 84q12-14 22 0t22 0 22-2" stroke="#2F6FED"/><circle cx="78" cy="48" r="9" stroke="#F2B705"/></g></svg>`+T("Telephone Doodle","font:400 14cqw/1 'Permanent Marker';color:#3C2A1E")},
    caption:{bg:"radial-gradient(circle,#FFC800 1.4px,transparent 1.6px) 0 0/10px 10px,#FFD93D",art:()=>`<svg class="fill" viewBox="0 0 100 100"><path d="M18 52h64a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H48l-12 10v-10H18a6 6 0 0 1-6-6V58a6 6 0 0 1 6-6z" fill="#fff" stroke="#1A1A1A" stroke-width="2.4"/><path d="M22 62h50M22 71h32" stroke="#1A1A1A" stroke-width="2.4" stroke-linecap="round"/></svg>`+T("Caption Clash","font:400 17cqw/.9 Bangers;color:#1A1A1A;letter-spacing:.02em")},
    dial:{bg:"#0E6E6E",art:()=>`<svg class="fill" viewBox="0 0 100 100"><path d="M14 84a36 36 0 0 1 72 0z" fill="#12807F" stroke="#FFF3D6" stroke-width="2.4"/><path d="M50 84L68 58" stroke="#FF7A45" stroke-width="3.4" stroke-linecap="round"/><circle cx="50" cy="84" r="5" fill="#FFF3D6"/><g stroke="#FFF3D6" stroke-width="1.6"><path d="M22 70l4 2M34 58l3 3M50 52v5M66 58l-3 3M78 70l-4 2"/></g></svg>`+T("Spectrum Dial","font:400 12.5cqw/1 Bungee;color:#FFF3D6")},
    clue:{bg:"#FFF8E7",art:()=>`<svg class="fill" viewBox="0 0 100 100"><g stroke="#00000014"><rect x="12" y="46" width="34" height="34" fill="#FFB3C7" transform="rotate(-6 29 63)"/><rect x="40" y="52" width="34" height="34" fill="#FFE680" transform="rotate(5 57 69)"/><rect x="58" y="42" width="30" height="30" fill="#A6E3C5" transform="rotate(-3 73 57)"/></g><g stroke="#3C2A1E" stroke-width="2" stroke-linecap="round"><path d="M20 62h18M48 68h18M64 55h14"/></g></svg>`+T("One Word Clue","font:400 14cqw/1 'Permanent Marker';color:#3C2A1E")},
    fleet:{bg:"#123A7A",art:()=>`<svg class="fill" viewBox="0 0 100 100"><defs><pattern id="bp" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#FFFFFF33" stroke-width=".7"/></pattern></defs><rect width="100" height="100" fill="url(#bp)"/><path d="M20 76h38l8-8H28z" fill="none" stroke="#D8E8FF" stroke-width="2"/><path d="M42 68V52l12 16" fill="none" stroke="#D8E8FF" stroke-width="2"/><path d="M72 52l10 10m0-10L72 62" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/></svg>`+T("Hidden Fleet","font:400 13cqw/1 'Special Elite';color:#D8E8FF")},
    potato:{bg:"#FF6B2C",art:()=>`<svg class="fill" viewBox="0 0 100 100"><circle cx="48" cy="68" r="22" fill="#1A1A1A"/><ellipse cx="40" cy="60" rx="6" ry="4" fill="#ffffff30" transform="rotate(-30 40 60)"/><path d="M58 48q6-8 14-6" stroke="#E8E1D0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M76 38l3-8M72 36l-6-6M80 42l8-2" stroke="#FFD93D" stroke-width="2.6" stroke-linecap="round"/><circle cx="74" cy="40" r="3.4" fill="#FFD93D"/></svg>`+T("Hot Potato Prompts","font:400 14.5cqw/.9 Bangers;color:#fff;letter-spacing:.02em")}
  };

  
  const BIG={derby:()=>`<div class="art dd">${derbyArt()}</div>`, c24:()=>`<div class="art c24">${c24Art()}</div>`};
  function art(g, base) {
    if (g.cover) return `<div class="art"><img class="cv" alt="" loading="lazy" decoding="async" src="${esc((base || "") + g.cover)}"></div>`;
    if (BIG[g.id]) return BIG[g.id]();
    if (SM[g.id]) return `<div class="art sm" style="background:${SM[g.id].bg}">${SM[g.id].art()}</div>`;
    const t = g.theme || {};
    return `<div class="art gen" style="background:${esc(t.bg || "#ddd")}"><span class="ttl" style="color:${esc(t.ink || "#222")}">${esc(nm(g))}</span></div>`;
  }
  const KEY = "party-games.recent.v1";
  const recent = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string").slice(0, 4) : []; } catch (e) { return []; } };
  const played = id => { try { localStorage.setItem(KEY, JSON.stringify([id].concat(recent().filter(x => x !== id)).slice(0, 4))); } catch (e) {} };
  window.PGTiles = { art, recent, played };
})();
