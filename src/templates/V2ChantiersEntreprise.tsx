/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2ChantiersEntreprise.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2ChantiersEntreprise({ v }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div>
<div className={"d-only"}>
<div className={"app"} style={{ minHeight: "100vh", display: "flex", background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "16px", lineHeight: "1.5" }}>
<aside className={"side"} style={{ flex: "0 0 248px", boxSizing: "border-box", background: "#f5f5f7", borderRight: "1px solid #e8e8ed", padding: "24px 16px", display: "flex", flexDirection: "column", gap: "28px", position: "sticky", top: "0", height: "100vh" }}>
<Link href="/espace/entreprise/accueil" className={"side-logo"} aria-label={"Amont, accueil de l'espace"} style={{ display: "block", padding: "4px 12px" }}>
<Image src={logoNoir} alt={""} style={{ width: "104px", height: "auto", display: "block" }} unoptimized />
</Link>
<nav aria-label={"Espace abonné"} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<Link href="/espace/entreprise/accueil" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"} />
</svg>
<span>Accueil</span>
</Link>
<Link href="/espace/entreprise/chantiers" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M9 7h11M9 12h11M9 17h11"} />
<circle cx={"5"} cy={"7"} r={"1"} />
<circle cx={"5"} cy={"12"} r={"1"} />
<circle cx={"5"} cy={"17"} r={"1"} />
</svg>
<span>Chantiers</span>
<span style={{ marginLeft: "auto", fontSize: "12px", fontWeight: "600", minWidth: "20px", height: "20px", padding: "0 6px", boxSizing: "border-box", borderRadius: "10px", background: "#1d1d1f", color: "#ffffff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>2</span>
</Link>
<Link href="/espace/entreprise/suivi" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<rect x={"4"} y={"4"} width={"4.5"} height={"16"} rx={"1.2"} />
<rect x={"9.75"} y={"4"} width={"4.5"} height={"11"} rx={"1.2"} />
<rect x={"15.5"} y={"4"} width={"4.5"} height={"7"} rx={"1.2"} />
</svg>
<span>Suivi</span>
</Link>
<Link href="/espace/entreprise/marche" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
</nav>
<nav aria-label={"Réglages"} style={{ display: "flex", flexDirection: "column", gap: "2px", paddingTop: "20px", borderTop: "1px solid #d9d9de" }}>
<Link href="/espace/entreprise/criteres" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 7h9M17 7h3M4 17h3M11 17h9"} />
<circle cx={"15"} cy={"7"} r={"2"} />
<circle cx={"9"} cy={"17"} r={"2"} />
</svg>
<span>Mes critères</span>
</Link>
<Link href="/espace/entreprise/compte" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"12"} cy={"8.5"} r={"3.5"} />
<path d={"M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"} />
</svg>
<span>Mon compte</span>
</Link>
<Link href="/espace/entreprise/aide" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"12"} cy={"12"} r={"8.5"} />
<path d={"M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"} />
<circle cx={"12"} cy={"17"} r={".6"} />
</svg>
<span>Aide</span>
</Link>
</nav>
<div className={"acct"} style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ padding: "16px", borderRadius: "10px", background: "#ffffff", border: "1px solid #e8e8ed", display: "flex", flexDirection: "column", gap: "4px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Dauphiné Bâtiment</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "10px", border: "1px solid #d9d9de" }}>Entreprise</span>
</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas, administrateur</div>
<Link href="/" style={{ fontSize: "13px", color: "#55555a", padding: "6px 0 0" }}>Déconnexion</Link>
</div>
</div>
</aside>
<main className={"mainwrap"} style={{ flex: "1 1 auto", minWidth: "0", display: "flex" }}>
<div className={"content"} style={{ flex: "1 1 auto", minWidth: "0", padding: "40px 48px 64px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px" }}>
<div>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "40px", lineHeight: "1.1" }}>Chantiers</h1>
<p style={{ margin: "8px 0 0", fontSize: "17px", color: "#55555a" }}>Tous les métiers · Isère, Savoie, Drôme</p>
</div>
<div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
<label style={{ display: "flex", alignItems: "center", gap: "8px", height: "40px", padding: "0 12px", border: "1px solid #d9d9de", borderRadius: "8px", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"11"} cy={"11"} r={"6"} />
<path d={"m20 20-4.5-4.5"} />
</svg>
<input type={"search"} aria-label={"Rechercher une commune ou une rue"} placeholder={"Commune, rue"} onChange={v.setQ} style={{ border: "0", outline: "none", width: "160px", background: "none", color: "#1d1d1f" }} />
</label>
<div role={"group"} aria-label={"Affichage"} style={{ display: "flex", padding: "3px", background: "#f5f5f7", borderRadius: "8px" }}>
<button type={"button"} onClick={v.showList} aria-pressed={v.listP} style={{ border: "0", cursor: "pointer", padding: "7px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", background: `${v.listBg}`, boxShadow: `${v.listSh}` }}>Liste</button>
{" "}
<button type={"button"} onClick={v.showMap} aria-pressed={v.mapP} style={{ border: "0", cursor: "pointer", padding: "7px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", background: `${v.mapBg}`, boxShadow: `${v.mapSh}` }}>Carte</button>
</div>
</div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginBottom: "16px" }}>
<div role={"group"} aria-label={"Chantiers affichés"} style={{ display: "flex", padding: "3px", background: "#f5f5f7", borderRadius: "8px" }}>
<button type={"button"} onClick={v.showMine} aria-pressed={v.mineP} style={{ border: "0", cursor: "pointer", padding: "7px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", background: `${v.mineBg}`, boxShadow: `${v.mineSh}` }}>Mes chantiers</button>
{" "}
<button type={"button"} onClick={v.showTeam} aria-pressed={v.teamP} style={{ border: "0", cursor: "pointer", padding: "7px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", background: `${v.teamBg}`, boxShadow: `${v.teamSh}` }}>Toute l'équipe</button>
</div>
<span style={{ fontSize: "14px", color: "#55555a" }}>{v.scopeNote}</span>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "16px" }}>
<span style={{ fontSize: "14px", color: "#55555a" }}>Filtrer :</span>
<button type={"button"} onClick={v.f1} aria-pressed={v.f1P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.f1Bg}`, color: `${v.f1Ink}` }}>Construction neuve</button>
<button type={"button"} onClick={v.f2} aria-pressed={v.f2P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.f2Bg}`, color: `${v.f2Ink}` }}>Extension</button>
<button type={"button"} onClick={v.f3} aria-pressed={v.f3P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.f3Bg}`, color: `${v.f3Ink}` }}>Piscine</button>
<button type={"button"} onClick={v.f4} aria-pressed={v.f4P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.f4Bg}`, color: `${v.f4Ink}` }}>Plus de 100 m²</button>
</div>
<div className={"tabs"} style={{ borderBottom: "1px solid #e8e8ed" }}>
<button type={"button"} onClick={v.tab_all} aria-pressed={v.tab_allP} style={{ border: "0", background: "none", cursor: "pointer", padding: "10px 2px", marginRight: "20px", fontSize: "15px", fontWeight: `${v.tab_allW}`, color: `${v.tab_allInk}`, borderBottom: `2px solid ${v.tab_allLine}` }}>
{"Tous "}
<span style={{ color: "#86868b", fontWeight: "500" }}>{v.c_all}</span>
</button>
<button type={"button"} onClick={v.tab_new} aria-pressed={v.tab_newP} style={{ border: "0", background: "none", cursor: "pointer", padding: "10px 2px", marginRight: "20px", fontSize: "15px", fontWeight: `${v.tab_newW}`, color: `${v.tab_newInk}`, borderBottom: `2px solid ${v.tab_newLine}` }}>
{"Nouveaux "}
<span style={{ color: "#86868b", fontWeight: "500" }}>{v.c_new}</span>
</button>
<button type={"button"} onClick={v.tab_todo} aria-pressed={v.tab_todoP} style={{ border: "0", background: "none", cursor: "pointer", padding: "10px 2px", marginRight: "20px", fontSize: "15px", fontWeight: `${v.tab_todoW}`, color: `${v.tab_todoInk}`, borderBottom: `2px solid ${v.tab_todoLine}` }}>
{"À contacter "}
<span style={{ color: "#86868b", fontWeight: "500" }}>{v.c_todo}</span>
</button>
<button type={"button"} onClick={v.tab_done} aria-pressed={v.tab_doneP} style={{ border: "0", background: "none", cursor: "pointer", padding: "10px 2px", marginRight: "20px", fontSize: "15px", fontWeight: `${v.tab_doneW}`, color: `${v.tab_doneInk}`, borderBottom: `2px solid ${v.tab_doneLine}` }}>
{"Contactés "}
<span style={{ color: "#86868b", fontWeight: "500" }}>{v.c_done}</span>
</button>
<button type={"button"} onClick={v.tab_quote} aria-pressed={v.tab_quoteP} style={{ border: "0", background: "none", cursor: "pointer", padding: "10px 2px", marginRight: "20px", fontSize: "15px", fontWeight: `${v.tab_quoteW}`, color: `${v.tab_quoteInk}`, borderBottom: `2px solid ${v.tab_quoteLine}` }}>
{"Devis envoyés "}
<span style={{ color: "#86868b", fontWeight: "500" }}>{v.c_quote}</span>
</button>
</div>
<div className={"split"} style={{ display: "flex", border: "1px solid #e8e8ed", borderTop: "0", borderRadius: "0 0 12px 12px", overflow: "hidden", minHeight: "600px" }}>
<div className={"split-list"} style={{ flex: `${v.listFlex}`, minWidth: "0", borderRight: `1px solid ${v.listLine}`, overflow: "auto" }}>
{!!v.r1Show && (<button type={"button"} onClick={v.r1Pick} aria-pressed={v.r1P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r1Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r1Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r1Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Piscine · 32 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>9 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"12 rue des Tilleuls, Meylan · à 6 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Lucas</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r1TagBg}`, color: `${v.r1TagInk}` }}>{v.r1Status}</span>
</span>
</span>
</button>)}
{!!v.r2Show && (<button type={"button"} onClick={v.r2Pick} aria-pressed={v.r2P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r2Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r2Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r2Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Extension · 25 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>8 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"4 chemin des Vignes, Saint-Égrève · à 11 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Sarah</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r2TagBg}`, color: `${v.r2TagInk}` }}>{v.r2Status}</span>
</span>
</span>
</button>)}
{!!v.r3Show && (<button type={"button"} onClick={v.r3Pick} aria-pressed={v.r3P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r3Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r3Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r3Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Maison neuve · 120 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>5 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"Impasse des Lilas, Meylan · à 7 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Lucas</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r3TagBg}`, color: `${v.r3TagInk}` }}>{v.r3Status}</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", whiteSpace: "nowrap", border: "1px solid #d9d9de" }}>Gros chantier</span>
</span>
</span>
</button>)}
{!!v.r4Show && (<button type={"button"} onClick={v.r4Pick} aria-pressed={v.r4P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r4Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r4Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r4Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Piscine · 40 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>3 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"9 allée des Érables, Échirolles · à 18 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Karim</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r4TagBg}`, color: `${v.r4TagInk}` }}>{v.r4Status}</span>
</span>
</span>
</button>)}
{!!v.r5Show && (<button type={"button"} onClick={v.r5Pick} aria-pressed={v.r5P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r5Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r5Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r5Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Garage · 30 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>28 nov.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"Route des Saules, Saint-Égrève · à 12 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Sarah</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r5TagBg}`, color: `${v.r5TagInk}` }}>{v.r5Status}</span>
</span>
</span>
</button>)}
{!!v.r6Show && (<button type={"button"} onClick={v.r6Pick} aria-pressed={v.r6P} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: "0", borderBottom: "1px solid #e8e8ed", background: `${v.r6Bg}`, padding: "16px 20px 16px 17px", borderLeft: `3px solid ${v.r6Edge}`, display: "flex", gap: "14px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", marginTop: "2px", width: `${v.pinSz}`, height: `${v.pinSz}`, borderRadius: "50%", background: `${v.r6Pin}`, color: "#ffffff", fontSize: "12px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>6</span>
{" "}
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Extension · 18 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>25 nov.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>
{"2 rue du Moulin, Échirolles · à 21 km · "}
<strong style={{ color: "#1d1d1f", fontWeight: "600" }}>Karim</strong>
</span>
{" "}
<span style={{ display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "20px", background: `${v.r6TagBg}`, color: `${v.r6TagInk}` }}>{v.r6Status}</span>
</span>
</span>
</button>)}
{!!v.empty && (<p style={{ margin: "0", padding: "40px 20px", textAlign: "center", color: "#55555a" }}>Aucun chantier ne correspond.</p>)}
<p style={{ margin: "0", padding: "14px 20px", fontSize: "14px", color: "#55555a" }}>Historique complet</p>
</div>
<div className={"fade"} style={{ flex: "1 1 auto", minWidth: "0", display: `${v.panelDisp}` }}>
{!!v.listView && (<><div style={{ position: "relative", borderBottom: "1px solid #e8e8ed", maxHeight: "280px", overflow: "hidden" }}>
<button className={"btn"} type={"button"} onClick={v.closeSel} style={{ position: "absolute", top: "12px", right: "12px", zIndex: "1", minHeight: "40px", padding: "0 14px", borderRadius: "6px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>Fermer</button>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Carte des chantiers, illustrative"} style={{ display: "block", width: "100%", height: "auto", marginTop: "-60px" }}>
<rect x={"0"} y={"0"} width={"800"} height={"500"} fill={"#f1f0ea"} />
<path d={"M560 -10 C600 60 700 70 820 40.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 400 C60 380 90 450 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M578 -10 C618 60 718 70 820 65.2"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 418 C60 398 90 468 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M596 -10 C636 60 736 70 820 90.4"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 436 C60 416 90 486 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M614 -10 C654 60 754 70 820 115.6"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 454 C60 434 90 504 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M632 -10 C672 60 772 70 820 140.8"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 472 C60 452 90 522 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M650 -10 C690 60 790 70 820 166.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 490 C60 470 90 540 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<polygon points={"40,40 150,30 190,90 120,140 50,120"} fill={"#e2e9d8"} />
<polygon points={"660,380 760,360 800,430 800,500 690,500"} fill={"#e2e9d8"} />
<polygon points={"430,400 500,390 520,450 440,470"} fill={"#e2e9d8"} />
<path d={"M-20 130 C110 170 210 150 300 245 C380 330 520 345 820 430"} fill={"none"} stroke={"#d3dfe8"} strokeWidth={"20"} strokeLinecap={"round"} />
<ellipse cx={"700"} cy={"200"} rx={"46"} ry={"26"} fill={"#d3dfe8"} />
<rect x={"313"} y={"185"} width={"15"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"281"} y={"178"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"336"} y={"193"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"327"} y={"219"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"283"} y={"220"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"300"} y={"173"} width={"18"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"278"} y={"194"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"309"} y={"219"} width={"11"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"345"} y={"205"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"285"} y={"190"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"342"} y={"174"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"351"} y={"192"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"312"} y={"225"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"318"} y={"204"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"303"} y={"176"} width={"18"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"339"} y={"229"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"308"} y={"175"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"293"} y={"209"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"325"} y={"171"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"315"} y={"210"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"346"} y={"224"} width={"10"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"306"} y={"226"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"311"} y={"223"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"357"} y={"210"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"587"} y={"287"} width={"18"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"273"} width={"12"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"558"} y={"297"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"276"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"593"} y={"301"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"612"} y={"301"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"629"} y={"314"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"288"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"626"} y={"295"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"617"} y={"289"} width={"13"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"542"} y={"284"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"306"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"316"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"592"} y={"279"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"549"} y={"290"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"598"} y={"286"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"618"} y={"272"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"614"} y={"285"} width={"17"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"588"} y={"269"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"314"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"586"} y={"312"} width={"16"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"556"} y={"328"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"603"} y={"305"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"309"} width={"13"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"240"} y={"346"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"178"} y={"372"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"219"} y={"364"} width={"10"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"218"} y={"372"} width={"11"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"390"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"230"} y={"350"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"181"} y={"351"} width={"17"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"197"} y={"329"} width={"9"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"212"} y={"359"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"209"} y={"370"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"339"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"369"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"231"} y={"326"} width={"16"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"234"} y={"336"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"387"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"233"} y={"368"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"211"} y={"377"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"173"} y={"342"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"385"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"236"} y={"370"} width={"11"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"154"} y={"327"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"207"} y={"350"} width={"12"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"184"} y={"353"} width={"13"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"367"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"528"} y={"93"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"596"} y={"139"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"580"} y={"105"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"568"} y={"109"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"108"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"591"} y={"101"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"553"} y={"147"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"543"} y={"110"} width={"13"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"524"} y={"150"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"520"} y={"142"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"121"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"576"} y={"117"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"583"} y={"111"} width={"16"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"565"} y={"101"} width={"15"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"95"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"521"} y={"113"} width={"13"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"132"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"529"} y={"145"} width={"12"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"562"} y={"148"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"532"} y={"141"} width={"17"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"139"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"97"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"144"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"561"} y={"128"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<path d={"M274 192 L364 204"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M310 162 L318 234"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M284 222 L350 174"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M544 292 L634 304"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M580 262 L588 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M554 322 L620 274"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M154 352 L244 364"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M190 322 L198 394"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M164 382 L230 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M514 112 L604 124"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M550 82 L558 154"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M524 142 L590 94"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M320 200 Q360 240 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q500 270 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q300 320 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q470 170 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q440 140 560 120"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q240 270 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q640 380 700 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 245 Q150 210 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q620 50 700 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q160 440 110 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q700 300 820 330"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q300 90 260 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#d6d2c7"} strokeWidth={"17"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#ffffff"} strokeWidth={"12"} strokeLinecap={"round"} />
<text x={"190"} y={"168"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>MEYLAN</text>
<text x={"640"} y={"378"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>SAINT-ÉGRÈVE</text>
<text x={"228"} y={"440"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>ÉCHIROLLES</text>
<text x={"540"} y={"72"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>CROLLES</text>
<text x={"470"} y={"360"} fontSize={"12"} fontStyle={"italic"} fill={"#8fa5b8"} transform={"rotate(10 470 360)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Isère</text>
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<g onClick={v.r1Pick} transform={`translate(350 190) scale(${v.r1S})`} style={{ cursor: "pointer", display: `${v.r1Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r1Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
<g onClick={v.r2Pick} transform={`translate(590 282) scale(${v.r2S})`} style={{ cursor: "pointer", display: `${v.r2Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r2Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
<g onClick={v.r3Pick} transform={`translate(296 226) scale(${v.r3S})`} style={{ cursor: "pointer", display: `${v.r3Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r3Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
<g onClick={v.r4Pick} transform={`translate(206 378) scale(${v.r4S})`} style={{ cursor: "pointer", display: `${v.r4Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r4Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>4</text>
</g>
<g onClick={v.r5Pick} transform={`translate(622 330) scale(${v.r5S})`} style={{ cursor: "pointer", display: `${v.r5Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r5Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>5</text>
</g>
<g onClick={v.r6Pick} transform={`translate(160 332) scale(${v.r6S})`} style={{ cursor: "pointer", display: `${v.r6Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r6Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>6</text>
</g>
</svg>
</div><div style={{ padding: "32px 36px 40px", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "flex-start" }}>
<div>
<div style={{ fontSize: "14px", color: "#86868b" }}>{"Chantier n° "}{v.selNum}{" · déposé le "}{v.selDate}</div>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "32px", lineHeight: "1.15", marginTop: "4px" }}>{v.selType}</h2>
<div style={{ color: "#55555a", fontSize: "17px" }}>{v.selAddr}</div>
</div>
<span style={{ flex: "0 0 auto", fontSize: "13px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: `${v.selTagBg}`, color: `${v.selTagInk}` }}>{v.selStatus}</span>
</div>
<div className={"facts"} style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "0 20px" }}>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>État</div>
<div style={{ fontWeight: "600" }}>{v.selState}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Surface</div>
<div style={{ fontWeight: "600" }}>{v.selSurf}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Distance</div>
<div style={{ fontWeight: "600" }}>{v.selDist}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Assigné à</div>
<div style={{ fontWeight: "600" }}>{v.selWho}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Parcelle</div>
<div style={{ fontWeight: "600" }}>{v.selParc}</div>
</div>
</div>
<p style={{ margin: "0", padding: "16px 18px", background: "#f5f5f7", borderRadius: "10px" }}>{"« "}{v.selAvis}{" »"}</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button className={"btn"} type={"button"} onClick={v.openLetter} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "0", background: "#1d1d1f", color: "#ffffff" }}>Préparer le courrier</button>
<button className={"btn"} type={"button"} onClick={v.markDone} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Contacté</button>
<button className={"btn"} type={"button"} onClick={v.markQuote} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Devis envoyé</button>
<button className={"btn"} type={"button"} onClick={v.markWon} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Gagné</button>
<button className={"btn"} type={"button"} onClick={v.markNo} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Perdu</button>
</div>
{!!v.letter && (<div className={"fade"} style={{ border: "1px solid #d9d9de", borderRadius: "10px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<span style={{ fontSize: "13px", color: "#86868b" }}>Aperçu du courrier</span>
<button type={"button"} onClick={v.closeLetter} style={{ border: "0", background: "none", cursor: "pointer", fontSize: "14px", textDecoration: "underline", padding: "0" }}>Fermer</button>
</div>
<div>Madame, Monsieur,</div>
<div>{"Artisan près de chez vous, je peux vous proposer un devis gratuit pour votre projet de "}{v.selTypeLow}.</div>
<div>Lucas, Dauphiné Bâtiment</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Adresse issue d'un avis publié en mairie. Pour ne plus être contacté : page « Retirer mon adresse » sur le site d'Amont.</div>
</div>)}
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "15px", padding: "4px 0" }}>Ouvrir la fiche complète ›</Link>
</div></>)}
{!!v.mapView && (<><div style={{ position: "relative" }}>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Carte des chantiers, illustrative"} style={{ display: "block", width: "100%", height: "auto" }}>
<rect x={"0"} y={"0"} width={"800"} height={"500"} fill={"#f1f0ea"} />
<path d={"M560 -10 C600 60 700 70 820 40.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 400 C60 380 90 450 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M578 -10 C618 60 718 70 820 65.2"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 418 C60 398 90 468 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M596 -10 C636 60 736 70 820 90.4"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 436 C60 416 90 486 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M614 -10 C654 60 754 70 820 115.6"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 454 C60 434 90 504 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M632 -10 C672 60 772 70 820 140.8"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 472 C60 452 90 522 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M650 -10 C690 60 790 70 820 166.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 490 C60 470 90 540 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<polygon points={"40,40 150,30 190,90 120,140 50,120"} fill={"#e2e9d8"} />
<polygon points={"660,380 760,360 800,430 800,500 690,500"} fill={"#e2e9d8"} />
<polygon points={"430,400 500,390 520,450 440,470"} fill={"#e2e9d8"} />
<path d={"M-20 130 C110 170 210 150 300 245 C380 330 520 345 820 430"} fill={"none"} stroke={"#d3dfe8"} strokeWidth={"20"} strokeLinecap={"round"} />
<ellipse cx={"700"} cy={"200"} rx={"46"} ry={"26"} fill={"#d3dfe8"} />
<rect x={"313"} y={"185"} width={"15"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"281"} y={"178"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"336"} y={"193"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"327"} y={"219"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"283"} y={"220"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"300"} y={"173"} width={"18"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"278"} y={"194"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"309"} y={"219"} width={"11"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"345"} y={"205"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"285"} y={"190"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"342"} y={"174"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"351"} y={"192"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"312"} y={"225"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"318"} y={"204"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"303"} y={"176"} width={"18"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"339"} y={"229"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"308"} y={"175"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"293"} y={"209"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"325"} y={"171"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"315"} y={"210"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"346"} y={"224"} width={"10"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"306"} y={"226"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"311"} y={"223"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"357"} y={"210"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"587"} y={"287"} width={"18"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"273"} width={"12"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"558"} y={"297"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"276"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"593"} y={"301"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"612"} y={"301"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"629"} y={"314"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"288"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"626"} y={"295"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"617"} y={"289"} width={"13"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"542"} y={"284"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"306"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"316"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"592"} y={"279"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"549"} y={"290"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"598"} y={"286"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"618"} y={"272"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"614"} y={"285"} width={"17"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"588"} y={"269"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"314"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"586"} y={"312"} width={"16"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"556"} y={"328"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"603"} y={"305"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"309"} width={"13"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"240"} y={"346"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"178"} y={"372"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"219"} y={"364"} width={"10"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"218"} y={"372"} width={"11"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"390"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"230"} y={"350"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"181"} y={"351"} width={"17"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"197"} y={"329"} width={"9"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"212"} y={"359"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"209"} y={"370"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"339"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"369"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"231"} y={"326"} width={"16"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"234"} y={"336"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"387"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"233"} y={"368"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"211"} y={"377"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"173"} y={"342"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"385"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"236"} y={"370"} width={"11"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"154"} y={"327"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"207"} y={"350"} width={"12"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"184"} y={"353"} width={"13"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"367"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"528"} y={"93"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"596"} y={"139"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"580"} y={"105"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"568"} y={"109"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"108"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"591"} y={"101"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"553"} y={"147"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"543"} y={"110"} width={"13"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"524"} y={"150"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"520"} y={"142"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"121"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"576"} y={"117"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"583"} y={"111"} width={"16"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"565"} y={"101"} width={"15"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"95"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"521"} y={"113"} width={"13"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"132"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"529"} y={"145"} width={"12"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"562"} y={"148"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"532"} y={"141"} width={"17"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"139"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"97"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"144"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"561"} y={"128"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<path d={"M274 192 L364 204"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M310 162 L318 234"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M284 222 L350 174"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M544 292 L634 304"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M580 262 L588 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M554 322 L620 274"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M154 352 L244 364"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M190 322 L198 394"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M164 382 L230 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M514 112 L604 124"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M550 82 L558 154"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M524 142 L590 94"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M320 200 Q360 240 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q500 270 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q300 320 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q470 170 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q440 140 560 120"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q240 270 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q640 380 700 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 245 Q150 210 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q620 50 700 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q160 440 110 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q700 300 820 330"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q300 90 260 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#d6d2c7"} strokeWidth={"17"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#ffffff"} strokeWidth={"12"} strokeLinecap={"round"} />
<text x={"190"} y={"168"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>MEYLAN</text>
<text x={"640"} y={"378"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>SAINT-ÉGRÈVE</text>
<text x={"228"} y={"440"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>ÉCHIROLLES</text>
<text x={"540"} y={"72"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>CROLLES</text>
<text x={"470"} y={"360"} fontSize={"12"} fontStyle={"italic"} fill={"#8fa5b8"} transform={"rotate(10 470 360)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Isère</text>
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<g onClick={v.r1Pick} transform={`translate(350 190) scale(${v.r1S})`} style={{ cursor: "pointer", display: `${v.r1Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r1Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
<g onClick={v.r2Pick} transform={`translate(590 282) scale(${v.r2S})`} style={{ cursor: "pointer", display: `${v.r2Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r2Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
<g onClick={v.r3Pick} transform={`translate(296 226) scale(${v.r3S})`} style={{ cursor: "pointer", display: `${v.r3Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r3Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
<g onClick={v.r4Pick} transform={`translate(206 378) scale(${v.r4S})`} style={{ cursor: "pointer", display: `${v.r4Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r4Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>4</text>
</g>
<g onClick={v.r5Pick} transform={`translate(622 330) scale(${v.r5S})`} style={{ cursor: "pointer", display: `${v.r5Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r5Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>5</text>
</g>
<g onClick={v.r6Pick} transform={`translate(160 332) scale(${v.r6S})`} style={{ cursor: "pointer", display: `${v.r6Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r6Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>6</text>
</g>
</svg>
<div aria-hidden={"true"} style={{ position: "absolute", top: "12px", right: "12px", display: "flex", flexDirection: "column", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.12)" }}>
<span style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", border: "0", font: "inherit", fontSize: "18px", fontWeight: "600", color: "#1d1d1f", borderBottom: "1px solid #e8e8ed" }}>+</span>
<span style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", border: "0", font: "inherit", fontSize: "18px", fontWeight: "600", color: "#1d1d1f" }}>−</span>
</div>
<div aria-hidden={"true"} style={{ position: "absolute", left: "12px", bottom: "12px", display: "flex", alignItems: "center", gap: "8px", padding: "4px 10px", background: "rgba(255,255,255,0.9)", borderRadius: "6px", fontSize: "12px", color: "#55555a" }}>
<span style={{ display: "block", width: "48px", height: "6px", border: "2px solid #55555a", borderTop: "0" }} />
5 km
</div>
</div><div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", padding: "12px 16px", fontSize: "13px", color: "#55555a", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", background: "#1d1d1f", marginRight: "6px" }} />
Sélectionné
</span>
<span>
<span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", background: "#55555a", marginRight: "6px" }} />
Nouveau
</span>
<span>
<span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", background: "#a1a1a6", marginRight: "6px" }} />
Déjà vu
</span>
<span>
<span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", background: "#1d1d1f", marginRight: "6px" }} />
Votre entreprise
</span>
</div>{!!v.open && (<div style={{ padding: "32px 36px 40px", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "flex-start" }}>
<div>
<div style={{ fontSize: "14px", color: "#86868b" }}>{"Chantier n° "}{v.selNum}{" · déposé le "}{v.selDate}</div>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "32px", lineHeight: "1.15", marginTop: "4px" }}>{v.selType}</h2>
<div style={{ color: "#55555a", fontSize: "17px" }}>{v.selAddr}</div>
</div>
<span style={{ flex: "0 0 auto", fontSize: "13px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: `${v.selTagBg}`, color: `${v.selTagInk}` }}>{v.selStatus}</span>
</div>
<div className={"facts"} style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "0 20px" }}>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>État</div>
<div style={{ fontWeight: "600" }}>{v.selState}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Surface</div>
<div style={{ fontWeight: "600" }}>{v.selSurf}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Distance</div>
<div style={{ fontWeight: "600" }}>{v.selDist}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Assigné à</div>
<div style={{ fontWeight: "600" }}>{v.selWho}</div>
</div>
<div style={{ padding: "14px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Parcelle</div>
<div style={{ fontWeight: "600" }}>{v.selParc}</div>
</div>
</div>
<p style={{ margin: "0", padding: "16px 18px", background: "#f5f5f7", borderRadius: "10px" }}>{"« "}{v.selAvis}{" »"}</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button className={"btn"} type={"button"} onClick={v.openLetter} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "0", background: "#1d1d1f", color: "#ffffff" }}>Préparer le courrier</button>
<button className={"btn"} type={"button"} onClick={v.markDone} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Contacté</button>
<button className={"btn"} type={"button"} onClick={v.markQuote} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Devis envoyé</button>
<button className={"btn"} type={"button"} onClick={v.markWon} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Gagné</button>
<button className={"btn"} type={"button"} onClick={v.markNo} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff", color: "#1d1d1f" }}>Perdu</button>
</div>
{!!v.letter && (<div className={"fade"} style={{ border: "1px solid #d9d9de", borderRadius: "10px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<span style={{ fontSize: "13px", color: "#86868b" }}>Aperçu du courrier</span>
<button type={"button"} onClick={v.closeLetter} style={{ border: "0", background: "none", cursor: "pointer", fontSize: "14px", textDecoration: "underline", padding: "0" }}>Fermer</button>
</div>
<div>Madame, Monsieur,</div>
<div>{"Artisan près de chez vous, je peux vous proposer un devis gratuit pour votre projet de "}{v.selTypeLow}.</div>
<div>Lucas, Dauphiné Bâtiment</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Adresse issue d'un avis publié en mairie. Pour ne plus être contacté : page « Retirer mon adresse » sur le site d'Amont.</div>
</div>)}
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "15px", padding: "4px 0" }}>Ouvrir la fiche complète ›</Link>
</div>)}</>)}
</div>
</div>
</div>
</main>
</div>
</div>
<div className={"m-only"}>
<div className={"m-root"}>
<header style={{ position: "sticky", top: "0", zIndex: "40", height: "56px", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<Link href="/espace/entreprise/accueil" aria-label={"Accueil de l'espace"} style={{ display: "flex", alignItems: "center", height: "44px" }}>
<Image src={symbole} alt={""} style={{ height: "20px", width: "auto", display: "block" }} unoptimized />
</Link>
<span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontWeight: "600", fontSize: "16px", whiteSpace: "nowrap" }} />
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "10px", border: "1px solid #d9d9de" }}>Entreprise</span>
</header>
<main style={{ padding: "20px 16px 100px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>Chantiers</h1>
<div role={"group"} aria-label={"Affichage"} style={{ display: "flex", padding: "3px", background: "#f5f5f7", borderRadius: "10px" }}>
<button type={"button"} onClick={v.showList} aria-pressed={v.listP} style={{ border: "0", cursor: "pointer", padding: "7px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: `${v.listBg}`, boxShadow: `${v.listSh}` }}>Liste</button>
{" "}
<button type={"button"} onClick={v.showMap} aria-pressed={v.mapP} style={{ border: "0", cursor: "pointer", padding: "7px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: `${v.mapBg}`, boxShadow: `${v.mapSh}` }}>Carte</button>
</div>
</div>
<p style={{ margin: "6px 0 14px", color: "#55555a", fontSize: "15px" }}>Tous les métiers · Isère, Savoie, Drôme</p>
<label style={{ display: "flex", alignItems: "center", gap: "10px", height: "48px", padding: "0 14px", borderRadius: "12px", background: "#f5f5f7", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"11"} cy={"11"} r={"6"} />
<path d={"m20 20-4.5-4.5"} />
</svg>
<input type={"search"} aria-label={"Rechercher une commune ou une rue"} placeholder={"Commune, rue"} onChange={v.setQ} style={{ flex: "1", minWidth: "0", border: "0", outline: "none", background: "none", fontSize: "16px", color: "#1d1d1f" }} />
</label>
<div role={"group"} aria-label={"Chantiers affichés"} style={{ display: "flex", gap: "4px", padding: "4px", background: "#f5f5f7", borderRadius: "12px", marginTop: "14px" }}>
<button type={"button"} onClick={v.showMine} aria-pressed={v.mineP} style={{ flex: "1", minHeight: "38px", border: "0", borderRadius: "9px", cursor: "pointer", fontWeight: "600", fontSize: "14px", background: `${v.mineBg}`, boxShadow: `${v.mineSh}` }}>Mes chantiers</button>
{" "}
<button type={"button"} onClick={v.showTeam} aria-pressed={v.teamP} style={{ flex: "1", minHeight: "38px", border: "0", borderRadius: "9px", cursor: "pointer", fontWeight: "600", fontSize: "14px", background: `${v.teamBg}`, boxShadow: `${v.teamSh}` }}>Toute l'équipe</button>
</div>
<div className={"m-scroll"} style={{ marginTop: "14px" }}>
<button className={"m-press"} type={"button"} onClick={v.tab_all} aria-pressed={v.tab_allP} style={{ flex: "0 0 auto", minHeight: "38px", padding: "0 14px", borderRadius: "19px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_tb_all}`, background: `${v.m_tbg_all}`, color: `${v.m_tc_all}` }}>{"Tous "}{v.c_all}</button>
<button className={"m-press"} type={"button"} onClick={v.tab_new} aria-pressed={v.tab_newP} style={{ flex: "0 0 auto", minHeight: "38px", padding: "0 14px", borderRadius: "19px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_tb_new}`, background: `${v.m_tbg_new}`, color: `${v.m_tc_new}` }}>{"Nouveaux "}{v.c_new}</button>
<button className={"m-press"} type={"button"} onClick={v.tab_todo} aria-pressed={v.tab_todoP} style={{ flex: "0 0 auto", minHeight: "38px", padding: "0 14px", borderRadius: "19px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_tb_todo}`, background: `${v.m_tbg_todo}`, color: `${v.m_tc_todo}` }}>{"À contacter "}{v.c_todo}</button>
<button className={"m-press"} type={"button"} onClick={v.tab_done} aria-pressed={v.tab_doneP} style={{ flex: "0 0 auto", minHeight: "38px", padding: "0 14px", borderRadius: "19px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_tb_done}`, background: `${v.m_tbg_done}`, color: `${v.m_tc_done}` }}>{"Contactés "}{v.c_done}</button>
<button className={"m-press"} type={"button"} onClick={v.tab_quote} aria-pressed={v.tab_quoteP} style={{ flex: "0 0 auto", minHeight: "38px", padding: "0 14px", borderRadius: "19px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_tb_quote}`, background: `${v.m_tbg_quote}`, color: `${v.m_tc_quote}` }}>{"Devis "}{v.c_quote}</button>
</div>
<div className={"m-scroll"} style={{ marginTop: "8px" }}>
<button className={"m-press"} type={"button"} onClick={v.f1} aria-pressed={v.f1P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.f1Bg}`, color: `${v.f1Ink}` }}>Construction neuve</button>
<button className={"m-press"} type={"button"} onClick={v.f2} aria-pressed={v.f2P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.f2Bg}`, color: `${v.f2Ink}` }}>Extension</button>
<button className={"m-press"} type={"button"} onClick={v.f3} aria-pressed={v.f3P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.f3Bg}`, color: `${v.f3Ink}` }}>Piscine</button>
<button className={"m-press"} type={"button"} onClick={v.f4} aria-pressed={v.f4P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.f4Bg}`, color: `${v.f4Ink}` }}>Plus de 100 m²</button>
</div>
<div style={{ marginTop: "16px" }}>
{!!v.listView && (<>{!!v.r1Show && (<button className={"m-press"} type={"button"} onClick={v.r1Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r1Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Piscine · 32 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>9 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>12 rue des Tilleuls, Meylan · Lucas</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 6 km · déposé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r1TagBg}`, color: `${v.r1TagInk}` }}>{v.r1Status}</span>
</span>
</span>
</button>)}{!!v.r2Show && (<button className={"m-press"} type={"button"} onClick={v.r2Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r2Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Extension · 25 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>8 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>4 chemin des Vignes, Saint-Égrève · Sarah</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 11 km · déposé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r2TagBg}`, color: `${v.r2TagInk}` }}>{v.r2Status}</span>
</span>
</span>
</button>)}{!!v.r3Show && (<button className={"m-press"} type={"button"} onClick={v.r3Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r3Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Maison neuve · 120 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>5 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Impasse des Lilas, Meylan · Lucas</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 7 km · autorisé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r3TagBg}`, color: `${v.r3TagInk}` }}>{v.r3Status}</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", whiteSpace: "nowrap", border: "1px solid #d9d9de" }}>Gros chantier</span>
</span>
</span>
</button>)}{!!v.r4Show && (<button className={"m-press"} type={"button"} onClick={v.r4Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r4Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Piscine · 40 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>3 déc.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>9 allée des Érables, Échirolles · Karim</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 18 km · déposé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r4TagBg}`, color: `${v.r4TagInk}` }}>{v.r4Status}</span>
</span>
</span>
</button>)}{!!v.r5Show && (<button className={"m-press"} type={"button"} onClick={v.r5Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r5Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Garage · 30 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>28 nov.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Route des Saules, Saint-Égrève · Sarah</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 12 km · autorisé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r5TagBg}`, color: `${v.r5TagInk}` }}>{v.r5Status}</span>
</span>
</span>
</button>)}{!!v.r6Show && (<button className={"m-press"} type={"button"} onClick={v.r6Pick} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "30px", height: "30px", borderRadius: "50%", background: `${v.r6Pin}`, color: "#ffffff", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>6</span>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "700", fontSize: "16px" }}>Extension · 18 m²</span>
<span style={{ fontSize: "13px", color: "#86868b", whiteSpace: "nowrap" }}>25 nov.</span>
</span>
{" "}
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>2 rue du Moulin, Échirolles · Karim</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>à 21 km · autorisé</span>
{" "}
<span style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", background: `${v.r6TagBg}`, color: `${v.r6TagInk}` }}>{v.r6Status}</span>
</span>
</span>
</button>)}{!!v.empty && (<p style={{ margin: "0", padding: "40px 0", textAlign: "center", color: "#55555a" }}>Aucun chantier ne correspond.</p>)}<p style={{ margin: "6px 0 0", textAlign: "center", fontSize: "13px", color: "#86868b" }}>Historique complet</p></>)}
{!!v.mapView && (<><div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", overflow: "hidden" }}>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Carte des chantiers, illustrative"} style={{ display: "block", width: "100%", height: "auto" }}>
<rect x={"0"} y={"0"} width={"800"} height={"500"} fill={"#f1f0ea"} />
<path d={"M560 -10 C600 60 700 70 820 40.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 400 C60 380 90 450 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M578 -10 C618 60 718 70 820 65.2"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 418 C60 398 90 468 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M596 -10 C636 60 736 70 820 90.4"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 436 C60 416 90 486 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M614 -10 C654 60 754 70 820 115.6"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 454 C60 434 90 504 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M632 -10 C672 60 772 70 820 140.8"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 472 C60 452 90 522 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M650 -10 C690 60 790 70 820 166.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 490 C60 470 90 540 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<polygon points={"40,40 150,30 190,90 120,140 50,120"} fill={"#e2e9d8"} />
<polygon points={"660,380 760,360 800,430 800,500 690,500"} fill={"#e2e9d8"} />
<polygon points={"430,400 500,390 520,450 440,470"} fill={"#e2e9d8"} />
<path d={"M-20 130 C110 170 210 150 300 245 C380 330 520 345 820 430"} fill={"none"} stroke={"#d3dfe8"} strokeWidth={"20"} strokeLinecap={"round"} />
<ellipse cx={"700"} cy={"200"} rx={"46"} ry={"26"} fill={"#d3dfe8"} />
<rect x={"313"} y={"185"} width={"15"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"281"} y={"178"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"336"} y={"193"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"327"} y={"219"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"283"} y={"220"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"300"} y={"173"} width={"18"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"278"} y={"194"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"309"} y={"219"} width={"11"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"345"} y={"205"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"285"} y={"190"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"342"} y={"174"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"351"} y={"192"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"312"} y={"225"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"318"} y={"204"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"303"} y={"176"} width={"18"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"339"} y={"229"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"308"} y={"175"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"293"} y={"209"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"325"} y={"171"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"315"} y={"210"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"346"} y={"224"} width={"10"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"306"} y={"226"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"311"} y={"223"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"357"} y={"210"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"587"} y={"287"} width={"18"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"273"} width={"12"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"558"} y={"297"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"276"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"593"} y={"301"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"612"} y={"301"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"629"} y={"314"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"288"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"626"} y={"295"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"617"} y={"289"} width={"13"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"542"} y={"284"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"306"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"316"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"592"} y={"279"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"549"} y={"290"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"598"} y={"286"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"618"} y={"272"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"614"} y={"285"} width={"17"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"588"} y={"269"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"314"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"586"} y={"312"} width={"16"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"556"} y={"328"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"603"} y={"305"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"309"} width={"13"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"240"} y={"346"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"178"} y={"372"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"219"} y={"364"} width={"10"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"218"} y={"372"} width={"11"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"390"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"230"} y={"350"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"181"} y={"351"} width={"17"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"197"} y={"329"} width={"9"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"212"} y={"359"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"209"} y={"370"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"339"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"369"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"231"} y={"326"} width={"16"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"234"} y={"336"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"387"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"233"} y={"368"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"211"} y={"377"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"173"} y={"342"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"385"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"236"} y={"370"} width={"11"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"154"} y={"327"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"207"} y={"350"} width={"12"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"184"} y={"353"} width={"13"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"367"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"528"} y={"93"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"596"} y={"139"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"580"} y={"105"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"568"} y={"109"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"108"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"591"} y={"101"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"553"} y={"147"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"543"} y={"110"} width={"13"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"524"} y={"150"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"520"} y={"142"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"121"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"576"} y={"117"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"583"} y={"111"} width={"16"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"565"} y={"101"} width={"15"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"95"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"521"} y={"113"} width={"13"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"132"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"529"} y={"145"} width={"12"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"562"} y={"148"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"532"} y={"141"} width={"17"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"139"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"97"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"144"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"561"} y={"128"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<path d={"M274 192 L364 204"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M310 162 L318 234"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M284 222 L350 174"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M544 292 L634 304"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M580 262 L588 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M554 322 L620 274"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M154 352 L244 364"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M190 322 L198 394"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M164 382 L230 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M514 112 L604 124"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M550 82 L558 154"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M524 142 L590 94"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M320 200 Q360 240 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q500 270 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q300 320 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q470 170 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q440 140 560 120"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q240 270 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q640 380 700 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 245 Q150 210 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q620 50 700 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q160 440 110 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q700 300 820 330"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q300 90 260 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#d6d2c7"} strokeWidth={"17"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#ffffff"} strokeWidth={"12"} strokeLinecap={"round"} />
<text x={"190"} y={"168"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>MEYLAN</text>
<text x={"640"} y={"378"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>SAINT-ÉGRÈVE</text>
<text x={"228"} y={"440"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>ÉCHIROLLES</text>
<text x={"540"} y={"72"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>CROLLES</text>
<text x={"470"} y={"360"} fontSize={"12"} fontStyle={"italic"} fill={"#8fa5b8"} transform={"rotate(10 470 360)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Isère</text>
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<g onClick={v.r1Pick} transform={`translate(350 190) scale(${v.r1S})`} style={{ cursor: "pointer", display: `${v.r1Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r1Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
<g onClick={v.r2Pick} transform={`translate(590 282) scale(${v.r2S})`} style={{ cursor: "pointer", display: `${v.r2Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r2Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
<g onClick={v.r3Pick} transform={`translate(296 226) scale(${v.r3S})`} style={{ cursor: "pointer", display: `${v.r3Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r3Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
<g onClick={v.r4Pick} transform={`translate(206 378) scale(${v.r4S})`} style={{ cursor: "pointer", display: `${v.r4Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r4Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>4</text>
</g>
<g onClick={v.r5Pick} transform={`translate(622 330) scale(${v.r5S})`} style={{ cursor: "pointer", display: `${v.r5Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r5Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>5</text>
</g>
<g onClick={v.r6Pick} transform={`translate(160 332) scale(${v.r6S})`} style={{ cursor: "pointer", display: `${v.r6Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r6Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>6</text>
</g>
</svg>
</div><p style={{ margin: "10px 0 0", fontSize: "14px", color: "#55555a" }}>Touchez un repère pour ouvrir le chantier.</p></>)}
</div>
{!!v.open && (<div className={"m-in"} role={"dialog"} aria-label={"Fiche du chantier"} style={{ position: "fixed", inset: "0", zIndex: "70", background: "#ffffff", overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
<div style={{ position: "sticky", top: "0", zIndex: "2", height: "56px", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<button className={"m-press"} type={"button"} onClick={v.closeSel} aria-label={"Retour à la liste"} style={{ display: "flex", alignItems: "center", gap: "2px", height: "44px", border: "0", background: "none", cursor: "pointer", fontSize: "16px" }}>
<svg aria-hidden={"true"} width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"m15 6-6 6 6 6"} />
</svg>
<span>Chantiers</span>
</button>
{" "}
<span style={{ fontSize: "14px", color: "#55555a", paddingRight: "8px" }}>{"N° "}{v.selNum}</span>
</div>
<div style={{ borderBottom: "1px solid #e8e8ed" }}>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Carte des chantiers, illustrative"} style={{ display: "block", width: "100%", height: "auto" }}>
<rect x={"0"} y={"0"} width={"800"} height={"500"} fill={"#f1f0ea"} />
<path d={"M560 -10 C600 60 700 70 820 40.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 400 C60 380 90 450 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M578 -10 C618 60 718 70 820 65.2"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 418 C60 398 90 468 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M596 -10 C636 60 736 70 820 90.4"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 436 C60 416 90 486 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M614 -10 C654 60 754 70 820 115.6"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 454 C60 434 90 504 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M632 -10 C672 60 772 70 820 140.8"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 472 C60 452 90 522 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M650 -10 C690 60 790 70 820 166.0"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<path d={"M-10 490 C60 470 90 540 140 510"} fill={"none"} stroke={"#e2dfd6"} strokeWidth={"1.2"} />
<polygon points={"40,40 150,30 190,90 120,140 50,120"} fill={"#e2e9d8"} />
<polygon points={"660,380 760,360 800,430 800,500 690,500"} fill={"#e2e9d8"} />
<polygon points={"430,400 500,390 520,450 440,470"} fill={"#e2e9d8"} />
<path d={"M-20 130 C110 170 210 150 300 245 C380 330 520 345 820 430"} fill={"none"} stroke={"#d3dfe8"} strokeWidth={"20"} strokeLinecap={"round"} />
<ellipse cx={"700"} cy={"200"} rx={"46"} ry={"26"} fill={"#d3dfe8"} />
<rect x={"313"} y={"185"} width={"15"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"281"} y={"178"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"336"} y={"193"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"327"} y={"219"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"283"} y={"220"} width={"9"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"300"} y={"173"} width={"18"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"278"} y={"194"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"309"} y={"219"} width={"11"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"345"} y={"205"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"285"} y={"190"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"342"} y={"174"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"351"} y={"192"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"312"} y={"225"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"318"} y={"204"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"303"} y={"176"} width={"18"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"339"} y={"229"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"308"} y={"175"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"293"} y={"209"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"325"} y={"171"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"315"} y={"210"} width={"18"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"346"} y={"224"} width={"10"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"306"} y={"226"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"311"} y={"223"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"357"} y={"210"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"587"} y={"287"} width={"18"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"273"} width={"12"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"558"} y={"297"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"605"} y={"276"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"593"} y={"301"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"612"} y={"301"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"629"} y={"314"} width={"12"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"288"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"626"} y={"295"} width={"9"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"617"} y={"289"} width={"13"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"542"} y={"284"} width={"15"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"306"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"316"} width={"15"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"592"} y={"279"} width={"16"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"549"} y={"290"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"598"} y={"286"} width={"10"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"618"} y={"272"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"614"} y={"285"} width={"17"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"588"} y={"269"} width={"10"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"620"} y={"314"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"586"} y={"312"} width={"16"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"556"} y={"328"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"603"} y={"305"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"309"} width={"13"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"240"} y={"346"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"178"} y={"372"} width={"11"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"219"} y={"364"} width={"10"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"218"} y={"372"} width={"11"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"390"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"230"} y={"350"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"181"} y={"351"} width={"17"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"197"} y={"329"} width={"9"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"212"} y={"359"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"209"} y={"370"} width={"14"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"180"} y={"339"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"369"} width={"12"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"231"} y={"326"} width={"16"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"234"} y={"336"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"177"} y={"387"} width={"11"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"233"} y={"368"} width={"10"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"211"} y={"377"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"173"} y={"342"} width={"9"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"385"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"236"} y={"370"} width={"11"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"154"} y={"327"} width={"10"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"207"} y={"350"} width={"12"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"184"} y={"353"} width={"13"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"227"} y={"367"} width={"13"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"528"} y={"93"} width={"14"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"596"} y={"139"} width={"17"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"580"} y={"105"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"568"} y={"109"} width={"18"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"108"} width={"11"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"591"} y={"101"} width={"17"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"553"} y={"147"} width={"10"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"543"} y={"110"} width={"13"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"524"} y={"150"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"520"} y={"142"} width={"14"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"600"} y={"121"} width={"16"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"576"} y={"117"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"583"} y={"111"} width={"16"} height={"9"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"565"} y={"101"} width={"15"} height={"14"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"95"} width={"12"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"521"} y={"113"} width={"13"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"531"} y={"132"} width={"11"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"529"} y={"145"} width={"12"} height={"8"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"562"} y={"148"} width={"11"} height={"10"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"532"} y={"141"} width={"17"} height={"13"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"139"} width={"12"} height={"12"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"552"} y={"97"} width={"14"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"555"} y={"144"} width={"16"} height={"7"} rx={"1.5"} fill={"#e4e1d8"} />
<rect x={"561"} y={"128"} width={"17"} height={"11"} rx={"1.5"} fill={"#e4e1d8"} />
<path d={"M274 192 L364 204"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M310 162 L318 234"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M284 222 L350 174"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M544 292 L634 304"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M580 262 L588 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M554 322 L620 274"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M154 352 L244 364"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M190 322 L198 394"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M164 382 L230 334"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M514 112 L604 124"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M550 82 L558 154"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M524 142 L590 94"} fill={"none"} stroke={"#ffffff"} strokeWidth={"3"} strokeLinecap={"round"} />
<path d={"M320 200 Q360 240 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q500 270 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q300 320 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q470 170 400 262"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q440 140 560 120"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q240 270 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q640 380 700 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 245 Q150 210 320 200"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M560 120 Q620 50 700 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M200 360 Q160 440 110 520"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M590 300 Q700 300 820 330"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M320 200 Q300 90 260 -20"} fill={"none"} stroke={"#ffffff"} strokeWidth={"6"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#d6d2c7"} strokeWidth={"17"} strokeLinecap={"round"} />
<path d={"M-20 300 C160 285 300 300 420 272 C560 238 650 252 820 205"} fill={"none"} stroke={"#ffffff"} strokeWidth={"12"} strokeLinecap={"round"} />
<text x={"190"} y={"168"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>MEYLAN</text>
<text x={"640"} y={"378"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>SAINT-ÉGRÈVE</text>
<text x={"228"} y={"440"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>ÉCHIROLLES</text>
<text x={"540"} y={"72"} fontSize={"13"} fontWeight={"600"} letterSpacing={"0.06em"} fill={"#8a8a8f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>CROLLES</text>
<text x={"470"} y={"360"} fontSize={"12"} fontStyle={"italic"} fill={"#8fa5b8"} transform={"rotate(10 470 360)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Isère</text>
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<g onClick={v.r1Pick} transform={`translate(350 190) scale(${v.r1S})`} style={{ cursor: "pointer", display: `${v.r1Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r1Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
<g onClick={v.r2Pick} transform={`translate(590 282) scale(${v.r2S})`} style={{ cursor: "pointer", display: `${v.r2Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r2Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
<g onClick={v.r3Pick} transform={`translate(296 226) scale(${v.r3S})`} style={{ cursor: "pointer", display: `${v.r3Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r3Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
<g onClick={v.r4Pick} transform={`translate(206 378) scale(${v.r4S})`} style={{ cursor: "pointer", display: `${v.r4Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r4Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>4</text>
</g>
<g onClick={v.r5Pick} transform={`translate(622 330) scale(${v.r5S})`} style={{ cursor: "pointer", display: `${v.r5Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r5Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>5</text>
</g>
<g onClick={v.r6Pick} transform={`translate(160 332) scale(${v.r6S})`} style={{ cursor: "pointer", display: `${v.r6Vis}` }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={v.r6Pin} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>6</text>
</g>
</svg>
</div>
<div style={{ padding: "20px 16px 120px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start" }}>
<div style={{ fontSize: "14px", color: "#86868b" }}>{"Déposé le "}{v.selDate}</div>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: `${v.selTagBg}`, color: `${v.selTagInk}` }}>{v.selStatus}</span>
</div>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", lineHeight: "1.15", marginTop: "6px" }}>{v.selType}</h2>
<div style={{ color: "#55555a", fontSize: "17px" }}>{v.selAddr}</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px", marginTop: "18px" }}>
<div style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>État</div>
<div style={{ fontWeight: "600" }}>{v.selState}</div>
</div>
<div style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Surface</div>
<div style={{ fontWeight: "600" }}>{v.selSurf}</div>
</div>
<div style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Distance</div>
<div style={{ fontWeight: "600" }}>{v.selDist}</div>
</div>
<div style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Parcelle</div>
<div style={{ fontWeight: "600" }}>{v.selParc}</div>
</div>
<div style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Assigné à</div>
<div style={{ fontWeight: "600" }}>{v.selWho}</div>
</div>
</div>
<p style={{ margin: "16px 0 0", padding: "16px", background: "#f5f5f7", borderRadius: "12px" }}>{"« "}{v.selAvis}{" »"}</p>
<div style={{ marginTop: "22px" }}>
<div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: ".05em", textTransform: "uppercase", color: "#86868b" }}>Mettre à jour le suivi</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "10px" }}>
<button className={"m-press"} type={"button"} onClick={v.markDone} style={{ minHeight: "46px", borderRadius: "12px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>Contacté</button>
<button className={"m-press"} type={"button"} onClick={v.markQuote} style={{ minHeight: "46px", borderRadius: "12px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>Devis envoyé</button>
<button className={"m-press"} type={"button"} onClick={v.markWon} style={{ minHeight: "46px", borderRadius: "12px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>Gagné</button>
<button className={"m-press"} type={"button"} onClick={v.markNo} style={{ minHeight: "46px", borderRadius: "12px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>Perdu</button>
</div>
</div>
{!!v.letter && (<div className={"m-in"} style={{ marginTop: "18px", padding: "18px", border: "1px solid #d9d9de", borderRadius: "14px", fontSize: "15px", display: "flex", flexDirection: "column", gap: "8px" }}>
<div style={{ fontSize: "13px", color: "#86868b" }}>Aperçu du courrier</div>
<div>Madame, Monsieur,</div>
<div>{"Artisan près de chez vous, je peux vous proposer un devis gratuit pour votre projet de "}{v.selTypeLow}.</div>
<div>Lucas, Dauphiné Bâtiment</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Adresse issue d'un avis publié en mairie. Pour ne plus être contacté : page « Retirer mon adresse » sur le site d'Amont.</div>
<button type={"button"} onClick={v.closeLetter} style={{ alignSelf: "flex-start", border: "0", background: "none", padding: "4px 0", cursor: "pointer", textDecoration: "underline" }}>Fermer</button>
</div>)}
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "18px", padding: "16px 0", borderTop: "1px solid #e8e8ed", borderBottom: "1px solid #e8e8ed", fontWeight: "600", textDecoration: "none", color: "#1d1d1f" }}>
Ouvrir la fiche complète
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#86868b"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"m9 6 6 6-6 6"} />
</svg>
</Link>
</div>
<div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "45", padding: "12px 16px calc(12px + env(safe-area-inset-bottom))", background: "rgba(255,255,255,0.96)", borderTop: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<button className={"m-press"} type={"button"} onClick={v.openLetter} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Préparer le courrier</button>
</div>
</div>)}
</main>
<nav aria-label={"Espace abonné"} style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "44", display: "flex", padding: "4px 4px calc(4px + env(safe-area-inset-bottom))", background: "rgba(255,255,255,0.97)", borderTop: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<Link href="/espace/entreprise/accueil" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"} />
</svg>
<span>Accueil</span>
</Link>
<Link href="/espace/entreprise/chantiers" className={"m-press"} aria-current={"page"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "700", color: "#1d1d1f" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M9 7h11M9 12h11M9 17h11"} />
<circle cx={"5"} cy={"7"} r={"1"} />
<circle cx={"5"} cy={"12"} r={"1"} />
<circle cx={"5"} cy={"17"} r={"1"} />
</svg>
<span>Chantiers</span>
</Link>
<Link href="/espace/entreprise/suivi" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<rect x={"4"} y={"4"} width={"4.5"} height={"16"} rx={"1.2"} />
<rect x={"9.75"} y={"4"} width={"4.5"} height={"11"} rx={"1.2"} />
<rect x={"15.5"} y={"4"} width={"4.5"} height={"7"} rx={"1.2"} />
</svg>
<span>Suivi</span>
</Link>
<Link href="/espace/entreprise/marche" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
<Link href="/espace/entreprise/compte" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"12"} cy={"8.5"} r={"3.5"} />
<path d={"M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"} />
</svg>
<span>Compte</span>
</Link>
</nav>
</div>
</div>
</div>
    </>
  );
}
