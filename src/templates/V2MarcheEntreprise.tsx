/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2MarcheEntreprise.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2MarcheEntreprise({ v }: { v: Vals; names: string[] }) {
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
<Link href="/espace/entreprise/chantiers" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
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
<Link href="/espace/entreprise/marche" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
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
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "40px", lineHeight: "1.1" }}>Marché</h1>
<p style={{ margin: "8px 0 0", fontSize: "17px", color: "#55555a" }}>Tous les métiers · Isère, Savoie, Drôme</p>
</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Vendredi 11 décembre · mis à jour à 7 h</div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px", paddingBottom: "32px" }}>
<div style={{ flex: "1 1 160px" }}>
<div style={{ fontSize: "14px", color: "#55555a" }}>Projets ce mois</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "34px" }}>112</div>
</div>
<div style={{ flex: "1 1 160px" }}>
<div style={{ fontSize: "14px", color: "#55555a" }}>Sur un an</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "34px" }}>+12 %</div>
</div>
<div style={{ flex: "1 1 160px" }}>
<div style={{ fontSize: "14px", color: "#55555a" }}>Gros chantiers</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "34px" }}>16</div>
</div>
<div style={{ flex: "1 1 160px" }}>
<div style={{ fontSize: "14px", color: "#55555a" }}>Délai moyen de décision</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "34px" }}>2 mois</div>
</div>
</div>
<section style={{ padding: "28px 0", borderTop: "1px solid #e8e8ed" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "22px" }}>Projets déposés par mois</h2>
<svg viewBox={"0 0 800 232"} role={"img"} aria-label={"Projets déposés par mois"} style={{ display: "block", width: "100%", height: "auto", marginTop: "20px" }}>
<rect x={"12"} y={"119"} width={"40"} height={"81"} rx={"4"} fill={"#d2d2d7"} />
<text x={"32"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>janv.</text>
<rect x={"78"} y={"102"} width={"40"} height={"98"} rx={"4"} fill={"#d2d2d7"} />
<text x={"98"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>févr.</text>
<rect x={"144"} y={"75"} width={"40"} height={"125"} rx={"4"} fill={"#d2d2d7"} />
<text x={"164"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>mars</text>
<rect x={"210"} y={"48"} width={"40"} height={"152"} rx={"4"} fill={"#d2d2d7"} />
<text x={"230"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>avr.</text>
<rect x={"276"} y={"30"} width={"40"} height={"170"} rx={"4"} fill={"#d2d2d7"} />
<text x={"296"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>mai</text>
<rect x={"342"} y={"57"} width={"40"} height={"143"} rx={"4"} fill={"#d2d2d7"} />
<text x={"362"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>juin</text>
<rect x={"408"} y={"93"} width={"40"} height={"107"} rx={"4"} fill={"#d2d2d7"} />
<text x={"428"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>juil.</text>
<rect x={"474"} y={"128"} width={"40"} height={"72"} rx={"4"} fill={"#d2d2d7"} />
<text x={"494"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>août</text>
<rect x={"540"} y={"84"} width={"40"} height={"116"} rx={"4"} fill={"#d2d2d7"} />
<text x={"560"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>sept.</text>
<rect x={"606"} y={"66"} width={"40"} height={"134"} rx={"4"} fill={"#d2d2d7"} />
<text x={"626"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>oct.</text>
<rect x={"672"} y={"93"} width={"40"} height={"107"} rx={"4"} fill={"#d2d2d7"} />
<text x={"692"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>nov.</text>
<rect x={"738"} y={"75"} width={"40"} height={"125"} rx={"4"} fill={"#1d1d1f"} />
<text x={"758"} y={"224"} textAnchor={"middle"} fontSize={"13"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>déc.</text>
<text x={"758"} y={"20"} textAnchor={"middle"} fontSize={"14"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>112</text>
</svg>
</section>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px", paddingTop: "28px", borderTop: "1px solid #e8e8ed" }}>
<section style={{ flex: "1 1 360px", minWidth: "0" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "22px" }}>Par type de projet</h2>
<div style={{ marginTop: "14px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "0 0 180px" }}>Maisons neuves</span>
<span style={{ flex: "1", height: "10px", background: "#f5f5f7", borderRadius: "5px", overflow: "hidden" }}>
<span style={{ display: "block", height: "100%", width: "100%", background: "#1d1d1f", borderRadius: "5px" }} />
</span>
<span style={{ flex: "0 0 40px", textAlign: "right", fontWeight: "600" }}>40</span>
</div>
<div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "0 0 180px" }}>Extensions</span>
<span style={{ flex: "1", height: "10px", background: "#f5f5f7", borderRadius: "5px", overflow: "hidden" }}>
<span style={{ display: "block", height: "100%", width: "80%", background: "#1d1d1f", borderRadius: "5px" }} />
</span>
<span style={{ flex: "0 0 40px", textAlign: "right", fontWeight: "600" }}>32</span>
</div>
<div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "0 0 180px" }}>Piscines</span>
<span style={{ flex: "1", height: "10px", background: "#f5f5f7", borderRadius: "5px", overflow: "hidden" }}>
<span style={{ display: "block", height: "100%", width: "60%", background: "#1d1d1f", borderRadius: "5px" }} />
</span>
<span style={{ flex: "0 0 40px", textAlign: "right", fontWeight: "600" }}>24</span>
</div>
<div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "0 0 180px" }}>Garages et annexes</span>
<span style={{ flex: "1", height: "10px", background: "#f5f5f7", borderRadius: "5px", overflow: "hidden" }}>
<span style={{ display: "block", height: "100%", width: "40%", background: "#1d1d1f", borderRadius: "5px" }} />
</span>
<span style={{ flex: "0 0 40px", textAlign: "right", fontWeight: "600" }}>16</span>
</div>
</div>
</section>
<section style={{ flex: "1 1 300px", minWidth: "0" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "22px" }}>Communes les plus actives</h2>
<div style={{ marginTop: "14px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Meylan</span>
<span>
<strong>40</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>(+2 sur un mois)</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Saint-Égrève</span>
<span>
<strong>32</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>(+1 sur un mois)</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Échirolles</span>
<span>
<strong>24</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>(stable sur un mois)</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Crolles</span>
<span>
<strong>16</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>(-1 sur un mois)</span>
</span>
</div>
</div>
</section>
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
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>Marché</h1>
<p style={{ margin: "6px 0 0", color: "#55555a" }}>Tous les métiers · Isère, Savoie, Drôme</p>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "18px" }}>
<div style={{ padding: "16px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Projets ce mois</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px" }}>112</div>
</div>
<div style={{ padding: "16px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sur un an</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px" }}>+12 %</div>
</div>
<div style={{ padding: "16px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Gros chantiers</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px" }}>16</div>
</div>
<div style={{ padding: "16px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Délai de décision</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px" }}>2 mois</div>
</div>
</div>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Projets par mois</h2>
</div>
<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "14px 10px 6px" }}>
<svg viewBox={"0 0 340 176"} role={"img"} aria-label={"Projets déposés par mois"} style={{ display: "block", width: "100%", height: "auto" }}>
<rect x={"4"} y={"88"} width={"18"} height={"62"} rx={"4"} fill={"#d2d2d7"} />
<text x={"13"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>J</text>
<rect x={"32"} y={"75"} width={"18"} height={"75"} rx={"4"} fill={"#d2d2d7"} />
<text x={"41"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>F</text>
<rect x={"60"} y={"54"} width={"18"} height={"96"} rx={"4"} fill={"#d2d2d7"} />
<text x={"69"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>M</text>
<rect x={"88"} y={"34"} width={"18"} height={"116"} rx={"4"} fill={"#d2d2d7"} />
<text x={"97"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>A</text>
<rect x={"116"} y={"20"} width={"18"} height={"130"} rx={"4"} fill={"#d2d2d7"} />
<text x={"125"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>M</text>
<rect x={"144"} y={"41"} width={"18"} height={"109"} rx={"4"} fill={"#d2d2d7"} />
<text x={"153"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>J</text>
<rect x={"172"} y={"68"} width={"18"} height={"82"} rx={"4"} fill={"#d2d2d7"} />
<text x={"181"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>J</text>
<rect x={"200"} y={"95"} width={"18"} height={"55"} rx={"4"} fill={"#d2d2d7"} />
<text x={"209"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>A</text>
<rect x={"228"} y={"61"} width={"18"} height={"89"} rx={"4"} fill={"#d2d2d7"} />
<text x={"237"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>S</text>
<rect x={"256"} y={"47"} width={"18"} height={"103"} rx={"4"} fill={"#d2d2d7"} />
<text x={"265"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>O</text>
<rect x={"284"} y={"68"} width={"18"} height={"82"} rx={"4"} fill={"#d2d2d7"} />
<text x={"293"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>N</text>
<rect x={"312"} y={"54"} width={"18"} height={"96"} rx={"4"} fill={"#1d1d1f"} />
<text x={"321"} y={"170"} textAnchor={"middle"} fontSize={"12"} fill={"#86868b"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>D</text>
</svg>
</div>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Par type de projet</h2>
</div>
<div style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
<span>Maisons neuves</span>
<span style={{ fontWeight: "700" }}>40</span>
</div>
<div style={{ height: "8px", background: "#f5f5f7", borderRadius: "4px", overflow: "hidden" }}>
<div style={{ height: "100%", width: "100%", background: "#1d1d1f", borderRadius: "4px" }} />
</div>
</div>
<div style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
<span>Extensions</span>
<span style={{ fontWeight: "700" }}>32</span>
</div>
<div style={{ height: "8px", background: "#f5f5f7", borderRadius: "4px", overflow: "hidden" }}>
<div style={{ height: "100%", width: "80%", background: "#1d1d1f", borderRadius: "4px" }} />
</div>
</div>
<div style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
<span>Piscines</span>
<span style={{ fontWeight: "700" }}>24</span>
</div>
<div style={{ height: "8px", background: "#f5f5f7", borderRadius: "4px", overflow: "hidden" }}>
<div style={{ height: "100%", width: "60%", background: "#1d1d1f", borderRadius: "4px" }} />
</div>
</div>
<div style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
<span>Garages et annexes</span>
<span style={{ fontWeight: "700" }}>16</span>
</div>
<div style={{ height: "8px", background: "#f5f5f7", borderRadius: "4px", overflow: "hidden" }}>
<div style={{ height: "100%", width: "40%", background: "#1d1d1f", borderRadius: "4px" }} />
</div>
</div>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Communes les plus actives</h2>
</div>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Meylan</span>
<span>
<strong>40</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>+2</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Saint-Égrève</span>
<span>
<strong>32</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>+1</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Échirolles</span>
<span>
<strong>24</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>stable</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>Crolles</span>
<span>
<strong>16</strong>
{" "}
<span style={{ color: "#55555a", fontSize: "14px" }}>-1</span>
</span>
</div>
<div style={{ borderTop: "1px solid #e8e8ed" }} />
</section>
</main>
<nav aria-label={"Espace abonné"} style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "44", display: "flex", padding: "4px 4px calc(4px + env(safe-area-inset-bottom))", background: "rgba(255,255,255,0.97)", borderTop: "1px solid #e8e8ed", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
<Link href="/espace/entreprise/accueil" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"} />
</svg>
<span>Accueil</span>
</Link>
<Link href="/espace/entreprise/chantiers" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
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
<Link href="/espace/entreprise/marche" className={"m-press"} aria-current={"page"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "700", color: "#1d1d1f" }}>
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
