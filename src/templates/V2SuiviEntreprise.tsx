/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2SuiviEntreprise.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2SuiviEntreprise({ v }: { v: Vals; names: string[] }) {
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
<Link href="/espace/entreprise/suivi" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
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
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "40px", lineHeight: "1.1" }}>Suivi</h1>
<p style={{ margin: "8px 0 0", fontSize: "17px", color: "#55555a" }}>Faites avancer chaque chantier avec les flèches, jusqu'à « Gagné ».</p>
</div>
<div style={{ fontSize: "15px", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>{v.inProgress}</strong>
{" en cours · "}
<strong style={{ color: "#1d1d1f" }}>{v.n_won}</strong>
{" gagnés · taux de réussite "}
<strong style={{ color: "#1d1d1f" }}>{v.rate}</strong>
</div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "20px" }}>
<span style={{ fontSize: "14px", color: "#55555a" }}>Commercial :</span>
<button type={"button"} onClick={v.w0} aria-pressed={v.w0P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.w0Bg}`, color: `${v.w0Ink}` }}>Tous</button>
<button type={"button"} onClick={v.w1} aria-pressed={v.w1P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.w1Bg}`, color: `${v.w1Ink}` }}>Lucas</button>
<button type={"button"} onClick={v.w2} aria-pressed={v.w2P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.w2Bg}`, color: `${v.w2Ink}` }}>Sarah</button>
<button type={"button"} onClick={v.w3} aria-pressed={v.w3P} style={{ minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid #d9d9de", cursor: "pointer", fontSize: "14px", background: `${v.w3Bg}`, color: `${v.w3Ink}` }}>Karim</button>
</div>
<div style={{ display: "flex", gap: "12px", alignItems: "flex-start", overflowX: "auto", paddingBottom: "8px" }}>
<section aria-label={"À contacter"} style={{ flex: "1 1 0", minWidth: "150px", background: "#f5f5f7", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "15px", padding: "4px 4px 2px" }}>
<span>À contacter</span>
<span style={{ color: "#86868b" }}>{v.n_todo}</span>
</div>
{!!v.c1_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 32 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c1Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c1Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c2_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 25 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c2Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c2Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c3_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ fontWeight: "600", textDecoration: "none" }}>Maison neuve · 120 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c3Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c3Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c4_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 40 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c4Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c4Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c5_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ fontWeight: "600", textDecoration: "none" }}>Garage · 30 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c5Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c5Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c6_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 18 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c6Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c6Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c7_todo && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ fontWeight: "600", textDecoration: "none" }}>Rénovation · 60 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c7Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c7Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
</section>
<section aria-label={"Contacté"} style={{ flex: "1 1 0", minWidth: "150px", background: "#f5f5f7", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "15px", padding: "4px 4px 2px" }}>
<span>Contacté</span>
<span style={{ color: "#86868b" }}>{v.n_done}</span>
</div>
{!!v.c1_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 32 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c1Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c1Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c2_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 25 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c2Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c2Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c3_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ fontWeight: "600", textDecoration: "none" }}>Maison neuve · 120 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c3Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c3Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c4_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 40 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c4Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c4Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c5_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ fontWeight: "600", textDecoration: "none" }}>Garage · 30 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c5Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c5Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c6_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 18 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c6Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c6Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c7_done && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ fontWeight: "600", textDecoration: "none" }}>Rénovation · 60 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c7Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c7Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
</section>
<section aria-label={"Devis envoyé"} style={{ flex: "1 1 0", minWidth: "150px", background: "#f5f5f7", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "15px", padding: "4px 4px 2px" }}>
<span>Devis envoyé</span>
<span style={{ color: "#86868b" }}>{v.n_quote}</span>
</div>
{!!v.c1_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 32 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c1Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c1Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c2_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 25 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c2Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c2Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c3_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ fontWeight: "600", textDecoration: "none" }}>Maison neuve · 120 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c3Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c3Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c4_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 40 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c4Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c4Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c5_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ fontWeight: "600", textDecoration: "none" }}>Garage · 30 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c5Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c5Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c6_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 18 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c6Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c6Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c7_quote && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ fontWeight: "600", textDecoration: "none" }}>Rénovation · 60 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c7Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c7Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
</section>
<section aria-label={"Gagné"} style={{ flex: "1 1 0", minWidth: "150px", background: "#f5f5f7", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "15px", padding: "4px 4px 2px" }}>
<span>Gagné</span>
<span style={{ color: "#86868b" }}>{v.n_won}</span>
</div>
{!!v.c1_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 32 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c1Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c1Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c2_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 25 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c2Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c2Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c3_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ fontWeight: "600", textDecoration: "none" }}>Maison neuve · 120 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c3Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c3Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c4_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 40 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c4Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c4Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c5_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ fontWeight: "600", textDecoration: "none" }}>Garage · 30 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c5Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c5Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c6_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 18 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c6Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c6Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c7_won && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ fontWeight: "600", textDecoration: "none" }}>Rénovation · 60 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c7Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c7Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
</section>
<section aria-label={"Perdu"} style={{ flex: "1 1 0", minWidth: "150px", background: "#f5f5f7", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "15px", padding: "4px 4px 2px" }}>
<span>Perdu</span>
<span style={{ color: "#86868b" }}>{v.n_no}</span>
</div>
{!!v.c1_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 32 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c1Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c1Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c2_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 25 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c2Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c2Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c3_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ fontWeight: "600", textDecoration: "none" }}>Maison neuve · 120 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Lucas</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c3Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c3Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c4_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ fontWeight: "600", textDecoration: "none" }}>Piscine · 40 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c4Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c4Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c5_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ fontWeight: "600", textDecoration: "none" }}>Garage · 30 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c5Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c5Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c6_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ fontWeight: "600", textDecoration: "none" }}>Extension · 18 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Karim</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c6Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c6Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
{!!v.c7_no && (<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ fontWeight: "600", textDecoration: "none" }}>Rénovation · 60 m²</Link>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "13px", color: "#55555a" }}>Sarah</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "6px" }}>
<button type={"button"} aria-label={"Étape précédente"} onClick={v.c7Prev} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>‹</button>
<button type={"button"} aria-label={"Étape suivante"} onClick={v.c7Next} style={{ width: "34px", height: "34px", border: "1px solid #d9d9de", borderRadius: "6px", background: "#ffffff", cursor: "pointer" }}>›</button>
</div>
</div>)}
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
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>Suivi</h1>
<div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
<div style={{ flex: "1", padding: "14px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>En cours</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>{v.inProgress}</div>
</div>
<div style={{ flex: "1", padding: "14px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Gagnés</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>{v.n_won}</div>
</div>
<div style={{ flex: "1", padding: "14px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Réussite</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>{v.rate}</div>
</div>
</div>
<div className={"m-scroll"} style={{ marginTop: "18px" }}>
<button className={"m-press"} type={"button"} onClick={v.m_sg_todo} aria-pressed={v.m_sg_todoP} style={{ flex: "0 0 auto", minHeight: "40px", padding: "0 14px", borderRadius: "20px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_sg_todoB}`, background: `${v.m_sg_todoBg}`, color: `${v.m_sg_todoC}` }}>{"À contacter "}{v.n_todo}</button>
<button className={"m-press"} type={"button"} onClick={v.m_sg_done} aria-pressed={v.m_sg_doneP} style={{ flex: "0 0 auto", minHeight: "40px", padding: "0 14px", borderRadius: "20px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_sg_doneB}`, background: `${v.m_sg_doneBg}`, color: `${v.m_sg_doneC}` }}>{"Contacté "}{v.n_done}</button>
<button className={"m-press"} type={"button"} onClick={v.m_sg_quote} aria-pressed={v.m_sg_quoteP} style={{ flex: "0 0 auto", minHeight: "40px", padding: "0 14px", borderRadius: "20px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_sg_quoteB}`, background: `${v.m_sg_quoteBg}`, color: `${v.m_sg_quoteC}` }}>{"Devis "}{v.n_quote}</button>
<button className={"m-press"} type={"button"} onClick={v.m_sg_won} aria-pressed={v.m_sg_wonP} style={{ flex: "0 0 auto", minHeight: "40px", padding: "0 14px", borderRadius: "20px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_sg_wonB}`, background: `${v.m_sg_wonBg}`, color: `${v.m_sg_wonC}` }}>{"Gagné "}{v.n_won}</button>
<button className={"m-press"} type={"button"} onClick={v.m_sg_no} aria-pressed={v.m_sg_noP} style={{ flex: "0 0 auto", minHeight: "40px", padding: "0 14px", borderRadius: "20px", cursor: "pointer", fontSize: "14px", fontWeight: "600", border: `1px solid ${v.m_sg_noB}`, background: `${v.m_sg_noBg}`, color: `${v.m_sg_noC}` }}>{"Perdu "}{v.n_no}</button>
</div>
<div className={"m-scroll"} style={{ marginTop: "10px" }}>
<button className={"m-press"} type={"button"} onClick={v.w0} aria-pressed={v.w0P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.w0Bg}`, color: `${v.w0Ink}` }}>Tous</button>
<button className={"m-press"} type={"button"} onClick={v.w1} aria-pressed={v.w1P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.w1Bg}`, color: `${v.w1Ink}` }}>Lucas</button>
<button className={"m-press"} type={"button"} onClick={v.w2} aria-pressed={v.w2P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.w2Bg}`, color: `${v.w2Ink}` }}>Sarah</button>
<button className={"m-press"} type={"button"} onClick={v.w3} aria-pressed={v.w3P} style={{ flex: "0 0 auto", minHeight: "34px", padding: "0 12px", borderRadius: "17px", border: "1px dashed #d9d9de", cursor: "pointer", fontSize: "13px", background: `${v.w3Bg}`, color: `${v.w3Ink}` }}>Karim</button>
</div>
<div style={{ marginTop: "16px" }}>
{!!v.m_c1 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/1" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Piscine · 32 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 6 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Lucas</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c1Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c1Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c2 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/2" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Extension · 25 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 11 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Sarah</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c2Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c2Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c3 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/3" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Maison neuve · 120 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Meylan · à 7 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Lucas</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c3Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c3Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c4 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/4" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Piscine · 40 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 18 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Karim</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c4Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c4Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c5 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/5" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Garage · 30 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Saint-Égrève · à 12 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Sarah</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c5Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c5Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c6 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href="/espace/entreprise/chantiers/6" style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Extension · 18 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Échirolles · à 21 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Karim</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c6Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c6Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_c7 && (<div className={"m-in"} style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<Link href={v.ficheHref ?? "/espace/entreprise/chantiers/1"} style={{ display: "block", textDecoration: "none", color: "#1d1d1f" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>Rénovation · 60 m²</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Crolles · à 9 km</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Sarah</div>
</Link>
<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
<button className={"m-press"} type={"button"} onClick={v.c7Prev} aria-label={"Étape précédente"} style={{ display: `${v.m_prevDisp}`, alignItems: "center", justifyContent: "center", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "0 0 auto", width: "52px", padding: "0" }}>‹</button>
<button className={"m-press"} type={"button"} onClick={v.c7Next} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", textDecoration: "none", cursor: "pointer", minHeight: "44px", flex: "1", fontSize: "15px" }}>{v.m_nextLabel}</button>
</div>
</div>)}
{!!v.m_noCard && (<p style={{ margin: "0", padding: "40px 0", textAlign: "center", color: "#55555a" }}>Aucun chantier à cette étape.</p>)}
</div>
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
<Link href="/espace/entreprise/suivi" className={"m-press"} aria-current={"page"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "700", color: "#1d1d1f" }}>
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
