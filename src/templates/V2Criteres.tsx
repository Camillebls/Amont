/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2Criteres.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import { Fragment } from "react";
import { METIER_IDS } from "@/lib/dc";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2Criteres({ v, names }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div>
<div className={"d-only"}>
<div className={"app"} style={{ minHeight: "100vh", display: "flex", background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "16px", lineHeight: "1.5" }}>
<aside className={"side"} style={{ flex: "0 0 248px", boxSizing: "border-box", background: "#f5f5f7", borderRight: "1px solid #e8e8ed", padding: "24px 16px", display: "flex", flexDirection: "column", gap: "28px", position: "sticky", top: "0", height: "100vh" }}>
<Link href="/espace/pro/accueil" className={"side-logo"} aria-label={"Amont, accueil de l'espace"} style={{ display: "block", padding: "4px 12px" }}>
<Image src={logoNoir} alt={""} style={{ width: "104px", height: "auto", display: "block" }} unoptimized />
</Link>
<nav aria-label={"Espace abonné"} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<Link href="/espace/pro/accueil" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"} />
</svg>
<span>Accueil</span>
</Link>
<Link href="/espace/pro/chantiers" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M9 7h11M9 12h11M9 17h11"} />
<circle cx={"5"} cy={"7"} r={"1"} />
<circle cx={"5"} cy={"12"} r={"1"} />
<circle cx={"5"} cy={"17"} r={"1"} />
</svg>
<span>Chantiers</span>
<span style={{ marginLeft: "auto", fontSize: "12px", fontWeight: "600", minWidth: "20px", height: "20px", padding: "0 6px", boxSizing: "border-box", borderRadius: "10px", background: "#1d1d1f", color: "#ffffff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>2</span>
</Link>
<Link href="/espace/pro/suivi" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<rect x={"4"} y={"4"} width={"4.5"} height={"16"} rx={"1.2"} />
<rect x={"9.75"} y={"4"} width={"4.5"} height={"11"} rx={"1.2"} />
<rect x={"15.5"} y={"4"} width={"4.5"} height={"7"} rx={"1.2"} />
</svg>
<span>Suivi</span>
</Link>
<Link href="/espace/pro/marche" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
</nav>
<nav aria-label={"Réglages"} style={{ display: "flex", flexDirection: "column", gap: "2px", paddingTop: "20px", borderTop: "1px solid #d9d9de" }}>
<Link href="/espace/pro/criteres" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 7h9M17 7h3M4 17h3M11 17h9"} />
<circle cx={"15"} cy={"7"} r={"2"} />
<circle cx={"9"} cy={"17"} r={"2"} />
</svg>
<span>Mes critères</span>
</Link>
<Link href="/espace/pro/compte" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<circle cx={"12"} cy={"8.5"} r={"3.5"} />
<path d={"M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"} />
</svg>
<span>Mon compte</span>
</Link>
<Link href="/espace/pro/aide" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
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
<span style={{ fontWeight: "600" }}>Alpes Piscines</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "2px 8px", borderRadius: "10px", border: "1px solid #d9d9de" }}>Pro</span>
</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Thomas, administrateur</div>
<Link href="/" style={{ fontSize: "13px", color: "#55555a", padding: "6px 0 0" }}>Déconnexion</Link>
</div>
</div>
</aside>
<main className={"mainwrap"} style={{ flex: "1 1 auto", minWidth: "0", display: "flex" }}>
<div className={"content"} style={{ flex: "1 1 auto", minWidth: "0", padding: "40px 48px 64px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px" }}>
<div>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "40px", lineHeight: "1.1" }}>Mes critères</h1>
<p style={{ margin: "8px 0 0", fontSize: "17px", color: "#55555a" }}>Vous recevez seulement les chantiers qui correspondent à ces réglages.</p>
</div>
<div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
{!!v.saved && (<span role={"status"} style={{ fontSize: "15px", fontWeight: "600" }}>Enregistré</span>)}
<button className={"btn"} type={"button"} onClick={v.save} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 28px", border: "0", borderRadius: "8px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", cursor: "pointer", textDecoration: "none", minHeight: "46px" }}>Enregistrer</button>
</div>
</div>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Vos métiers</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Jusqu'à 3 métiers avec Pro.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
<h2 style={{ display: "none" }}>Vos métiers</h2>
<span style={{ fontSize: "14px", color: "#55555a" }}>{v.jCount}</span>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{METIER_IDS.map((n) => (
<Fragment key={n}>{!!v[`j${n}Sel`] && (<button type={"button"} onClick={v[`j${n}Tog`]} aria-label={`Retirer ${names[n - 1]}`} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", font: "inherit", fontSize: "15px", cursor: "pointer", background: "#1d1d1f", color: "#ffffff", borderColor: "#1d1d1f" }}>
{names[n - 1]}{" "}
<span aria-hidden={"true"} style={{ marginLeft: "6px", opacity: ".7" }}>×</span>
</button>)}</Fragment>
))}
</div>
<input type={"search"} aria-label={"Rechercher un métier"} placeholder={"Rechercher parmi 120 métiers : plombier, pisciniste, couvreur"} onChange={v.jSetQ} style={{ height: "48px", boxSizing: "border-box", padding: "0 14px", border: "1px solid #86868b", borderRadius: "6px", font: "inherit", background: "#ffffff" }} />
<div style={{ fontSize: "14px", color: "#55555a" }}>{v.jLabel}</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{METIER_IDS.map((n) => (
<Fragment key={n}>{!!v[`j${n}Show`] && (<button type={"button"} onClick={v[`j${n}Tog`]} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", font: "inherit", fontSize: "15px", cursor: "pointer", background: "#ffffff", color: "#1d1d1f" }}>{names[n - 1]}</button>)}</Fragment>
))}
</div>
{!!v.jFull && (<p role={"status"} style={{ margin: "0", fontSize: "14px", color: "#55555a" }}>{v.jFullMsg}</p>)}
</section>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Votre zone</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Jusqu'à 50 km avec Pro.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Ville de votre entreprise
<input type={"text"} defaultValue={"Grenoble"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
{" "}
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
<span style={{ display: "flex", justifyContent: "space-between" }}>
<span>Rayon</span>
<span>{v.km}{" km"}</span>
</span>
<input type={"range"} min={"5"} max={"50"} step={"5"} value={v.km} onChange={v.setKm} style={{ width: "100%", height: "32px" }} />
</label>
<div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid #e8e8ed" }}>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Aperçu de la zone couverte"} style={{ display: "block", width: "100%", height: "auto" }}>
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
<circle cx={"400"} cy={"262"} r={v.zoneR} fill={"rgba(29,29,31,0.03)"} stroke={"#1d1d1f"} strokeWidth={"1.5"} strokeDasharray={"7 6"} />
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
</svg>
</div>
</div>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Type et taille</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Pour ne garder que les projets qui comptent.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button type={"button"} onClick={v.y1} aria-pressed={v.y1P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y1Bg}`, color: `${v.y1Ink}` }}>Construction neuve</button>
<button type={"button"} onClick={v.y2} aria-pressed={v.y2P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y2Bg}`, color: `${v.y2Ink}` }}>Agrandissement</button>
<button type={"button"} onClick={v.y3} aria-pressed={v.y3P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y3Bg}`, color: `${v.y3Ink}` }}>Aménagement extérieur</button>
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "16px", maxWidth: "280px" }}>
Surface minimum
<select style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }}>
<option>Toutes</option>
<option selected>Plus de 20 m²</option>
<option>Plus de 50 m²</option>
<option>Plus de 100 m²</option>
</select>
</label>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Vos alertes</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Quand et où vous êtes prévenu.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<button type={"button"} role={"switch"} aria-checked={v.a1P} onClick={v.a1} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", width: "100%", textAlign: "left", background: "none", border: "0", borderTop: "1px solid #e8e8ed", padding: "16px 0", cursor: "pointer" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Email chaque matin</span>
<span style={{ display: "block", fontSize: "15px", color: "#55555a" }}>Le résumé des nouveaux chantiers, à 7 h.</span>
</span>
{" "}
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "46px", height: "28px", borderRadius: "14px", background: `${v.a1Track}`, position: "relative", transition: "background .2s" }}>
<span style={{ position: "absolute", top: "3px", left: `${v.a1Knob}`, width: "22px", height: "22px", borderRadius: "50%", background: "#ffffff", transition: "left .2s" }} />
</span>
</button>
<button type={"button"} role={"switch"} aria-checked={v.a2P} onClick={v.a2} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", width: "100%", textAlign: "left", background: "none", border: "0", borderTop: "1px solid #e8e8ed", padding: "16px 0", cursor: "pointer" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Aussi le week end</span>
<span style={{ display: "block", fontSize: "15px", color: "#55555a" }}>Sinon, ceux du week end arrivent le lundi.</span>
</span>
{" "}
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "46px", height: "28px", borderRadius: "14px", background: `${v.a2Track}`, position: "relative", transition: "background .2s" }}>
<span style={{ position: "absolute", top: "3px", left: `${v.a2Knob}`, width: "22px", height: "22px", borderRadius: "50%", background: "#ffffff", transition: "left .2s" }} />
</span>
</button>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", borderTop: "1px solid #e8e8ed", paddingTop: "16px" }}>
Envoyer à
<input type={"email"} defaultValue={"thomas@alpes-piscines.fr"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
</div>
</section>
</div>
</main>
</div>
</div>
<div className={"m-only"}>
<div className={"m-root"}>
<header style={{ position: "sticky", top: "0", zIndex: "40", height: "56px", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<Link href="/espace/pro/compte" className={"m-press"} aria-label={"Retour, Compte"} style={{ display: "flex", alignItems: "center", gap: "2px", height: "44px", marginLeft: "-8px", paddingRight: "8px", textDecoration: "none", color: "#1d1d1f", fontSize: "16px" }}>
<svg aria-hidden={"true"} width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"m15 6-6 6 6 6"} />
</svg>
<span>Compte</span>
</Link>
<span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontWeight: "600", fontSize: "16px", whiteSpace: "nowrap" }}>Mes critères</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "10px", border: "1px solid #d9d9de" }}>Pro</span>
</header>
<main style={{ padding: "20px 16px 170px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>Mes critères</h1>
<p style={{ margin: "6px 0 0", color: "#55555a" }}>Vous recevez seulement les chantiers qui y correspondent.</p>
<section style={{ marginTop: "24px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Vos métiers</h2>
</div>
<p style={{ margin: "-4px 0 12px", color: "#55555a", fontSize: "15px" }}>Jusqu'à 3 métiers avec Pro.</p>
<section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
<h2 style={{ display: "none" }}>Vos métiers</h2>
<span style={{ fontSize: "14px", color: "#55555a" }}>{v.jCount}</span>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{METIER_IDS.map((n) => (
<Fragment key={n}>{!!v[`j${n}Sel`] && (<button type={"button"} onClick={v[`j${n}Tog`]} aria-label={`Retirer ${names[n - 1]}`} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", font: "inherit", fontSize: "15px", cursor: "pointer", background: "#1d1d1f", color: "#ffffff", borderColor: "#1d1d1f" }}>
{names[n - 1]}{" "}
<span aria-hidden={"true"} style={{ marginLeft: "6px", opacity: ".7" }}>×</span>
</button>)}</Fragment>
))}
</div>
<input type={"search"} aria-label={"Rechercher un métier"} placeholder={"Rechercher parmi 120 métiers : plombier, pisciniste, couvreur"} onChange={v.jSetQ} style={{ height: "48px", boxSizing: "border-box", padding: "0 14px", border: "1px solid #86868b", borderRadius: "6px", font: "inherit", background: "#ffffff" }} />
<div style={{ fontSize: "14px", color: "#55555a" }}>{v.jLabel}</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{METIER_IDS.map((n) => (
<Fragment key={n}>{!!v[`j${n}Show`] && (<button type={"button"} onClick={v[`j${n}Tog`]} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", font: "inherit", fontSize: "15px", cursor: "pointer", background: "#ffffff", color: "#1d1d1f" }}>{names[n - 1]}</button>)}</Fragment>
))}
</div>
{!!v.jFull && (<p role={"status"} style={{ margin: "0", fontSize: "14px", color: "#55555a" }}>{v.jFullMsg}</p>)}
</section>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Votre zone</h2>
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Ville de votre entreprise
<input type={"text"} defaultValue={"Grenoble"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
{" "}
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "16px" }}>
<span style={{ display: "flex", justifyContent: "space-between" }}>
<span>Rayon</span>
<span>{v.km}{" km"}</span>
</span>
<input type={"range"} min={"5"} max={"50"} step={"5"} value={v.km} onChange={v.setKm} style={{ width: "100%", height: "36px", accentColor: "#1d1d1f" }} />
</label>
<div style={{ marginTop: "12px", borderRadius: "14px", overflow: "hidden", border: "1px solid #e8e8ed" }}>
<svg viewBox={"0 0 800 500"} role={"img"} aria-label={"Aperçu de la zone couverte"} style={{ display: "block", width: "100%", height: "auto" }}>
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
<circle cx={"400"} cy={"262"} r={v.zoneR} fill={"rgba(29,29,31,0.03)"} stroke={"#1d1d1f"} strokeWidth={"1.5"} strokeDasharray={"7 6"} />
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
</svg>
</div>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Type et taille</h2>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button className={"m-press"} type={"button"} onClick={v.y1} aria-pressed={v.y1P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y1Bg}`, color: `${v.y1Ink}` }}>Construction neuve</button>
<button className={"m-press"} type={"button"} onClick={v.y2} aria-pressed={v.y2P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y2Bg}`, color: `${v.y2Ink}` }}>Agrandissement</button>
<button className={"m-press"} type={"button"} onClick={v.y3} aria-pressed={v.y3P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.y3Bg}`, color: `${v.y3Ink}` }}>Aménagement extérieur</button>
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "16px" }}>
Surface minimum
<select style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }}>
<option>Toutes</option>
<option selected>Plus de 20 m²</option>
<option>Plus de 50 m²</option>
<option>Plus de 100 m²</option>
</select>
</label>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Vos alertes</h2>
</div>
<button type={"button"} role={"switch"} aria-checked={v.a1P} onClick={v.a1} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", width: "100%", textAlign: "left", background: "none", border: "0", borderTop: "1px solid #e8e8ed", padding: "16px 0", cursor: "pointer" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Email chaque matin</span>
<span style={{ display: "block", fontSize: "15px", color: "#55555a" }}>Le résumé des nouveaux chantiers, à 7 h.</span>
</span>
{" "}
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "50px", height: "30px", borderRadius: "15px", background: `${v.a1Track}`, position: "relative", transition: "background .2s" }}>
<span style={{ position: "absolute", top: "3px", left: `${v.a1Knob}`, width: "24px", height: "24px", borderRadius: "50%", background: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,.2)", transition: "left .2s" }} />
</span>
</button>
<button type={"button"} role={"switch"} aria-checked={v.a2P} onClick={v.a2} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", width: "100%", textAlign: "left", background: "none", border: "0", borderTop: "1px solid #e8e8ed", padding: "16px 0", cursor: "pointer" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Aussi le week end</span>
<span style={{ display: "block", fontSize: "15px", color: "#55555a" }}>Sinon, ceux du week end arrivent le lundi.</span>
</span>
{" "}
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "50px", height: "30px", borderRadius: "15px", background: `${v.a2Track}`, position: "relative", transition: "background .2s" }}>
<span style={{ position: "absolute", top: "3px", left: `${v.a2Knob}`, width: "24px", height: "24px", borderRadius: "50%", background: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,.2)", transition: "left .2s" }} />
</span>
</button>
</section>
</main>
<div style={{ position: "fixed", left: "0", right: "0", bottom: "calc(62px + env(safe-area-inset-bottom))", zIndex: "43", padding: "10px 16px", background: "rgba(255,255,255,0.96)", borderTop: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
{!!v.m_unsaved && (<button className={"m-press"} type={"button"} onClick={v.save} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Enregistrer</button>)}
{!!v.saved && (<div role={"status"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer", background: "#f5f5f7", color: "#1d1d1f" }}>Enregistré</div>)}
</div>
<nav aria-label={"Espace abonné"} style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "44", display: "flex", padding: "4px 4px calc(4px + env(safe-area-inset-bottom))", background: "rgba(255,255,255,0.97)", borderTop: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<Link href="/espace/pro/accueil" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"} />
</svg>
<span>Accueil</span>
</Link>
<Link href="/espace/pro/chantiers" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M9 7h11M9 12h11M9 17h11"} />
<circle cx={"5"} cy={"7"} r={"1"} />
<circle cx={"5"} cy={"12"} r={"1"} />
<circle cx={"5"} cy={"17"} r={"1"} />
</svg>
<span>Chantiers</span>
</Link>
<Link href="/espace/pro/suivi" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<rect x={"4"} y={"4"} width={"4.5"} height={"16"} rx={"1.2"} />
<rect x={"9.75"} y={"4"} width={"4.5"} height={"11"} rx={"1.2"} />
<rect x={"15.5"} y={"4"} width={"4.5"} height={"7"} rx={"1.2"} />
</svg>
<span>Suivi</span>
</Link>
<Link href="/espace/pro/marche" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
<Link href="/espace/pro/compte" className={"m-press"} aria-current={"page"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "700", color: "#1d1d1f" }}>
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
