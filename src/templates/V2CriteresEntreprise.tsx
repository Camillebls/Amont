/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2CriteresEntreprise.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import { Fragment } from "react";
import { METIER_IDS } from "@/lib/dc";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2CriteresEntreprise({ v, names }: { v: Vals; names: string[] }) {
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
<Link href="/espace/entreprise/marche" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
</nav>
<nav aria-label={"Réglages"} style={{ display: "flex", flexDirection: "column", gap: "2px", paddingTop: "20px", borderTop: "1px solid #d9d9de" }}>
<Link href="/espace/entreprise/criteres" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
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
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Tous les métiers avec Entreprise.</p>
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
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Vos départements, ou toute la France.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button type={"button"} onClick={v.d1} aria-pressed={v.d1P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d1Bg}`, color: `${v.d1Ink}` }}>Isère</button>
<button type={"button"} onClick={v.d2} aria-pressed={v.d2P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d2Bg}`, color: `${v.d2Ink}` }}>Savoie</button>
<button type={"button"} onClick={v.d3} aria-pressed={v.d3P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d3Bg}`, color: `${v.d3Ink}` }}>Haute-Savoie</button>
<button type={"button"} onClick={v.d4} aria-pressed={v.d4P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d4Bg}`, color: `${v.d4Ink}` }}>Drôme</button>
<button type={"button"} onClick={v.d5} aria-pressed={v.d5P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d5Bg}`, color: `${v.d5Ink}` }}>Rhône</button>
<button type={"button"} onClick={v.d6} aria-pressed={v.d6P} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d6Bg}`, color: `${v.d6Ink}` }}>Hautes-Alpes</button>
</div>
<button type={"button"} onClick={v.fr} aria-pressed={v.frP} style={{ marginTop: "12px", minHeight: "40px", padding: "0 16px", borderRadius: "20px", border: "1px solid #d9d9de", cursor: "pointer", fontWeight: "600", background: `${v.frBg}`, color: `${v.frInk}` }}>Toute la France</button>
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
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Répartition</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Chaque chantier va au commercial de sa zone. Les autres ne le voient pas.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "1 1 140px", fontWeight: "600" }}>Lucas</span>
<select aria-label={"Zone de Lucas"} style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff", flex: "1 1 200px", height: "44px" }}>
<option selected>Isère</option>
<option>Savoie</option>
<option>Drôme</option>
<option>Tous les départements</option>
</select>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "1 1 140px", fontWeight: "600" }}>Sarah</span>
<select aria-label={"Zone de Sarah"} style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff", flex: "1 1 200px", height: "44px" }}>
<option>Isère</option>
<option selected>Savoie</option>
<option>Drôme</option>
<option>Tous les départements</option>
</select>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ flex: "1 1 140px", fontWeight: "600" }}>Karim</span>
<select aria-label={"Zone de Karim"} style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff", flex: "1 1 200px", height: "44px" }}>
<option>Isère</option>
<option>Savoie</option>
<option selected>Drôme</option>
<option>Tous les départements</option>
</select>
</div>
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
<input type={"email"} defaultValue={"lucas@dauphine-batiment.fr"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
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
<Link href="/espace/entreprise/compte" className={"m-press"} aria-label={"Retour, Compte"} style={{ display: "flex", alignItems: "center", gap: "2px", height: "44px", marginLeft: "-8px", paddingRight: "8px", textDecoration: "none", color: "#1d1d1f", fontSize: "16px" }}>
<svg aria-hidden={"true"} width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"m15 6-6 6 6 6"} />
</svg>
<span>Compte</span>
</Link>
<span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontWeight: "600", fontSize: "16px", whiteSpace: "nowrap" }}>Mes critères</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "10px", border: "1px solid #d9d9de" }}>Entreprise</span>
</header>
<main style={{ padding: "20px 16px 170px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>Mes critères</h1>
<p style={{ margin: "6px 0 0", color: "#55555a" }}>Vous recevez seulement les chantiers qui y correspondent.</p>
<section style={{ marginTop: "24px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Vos métiers</h2>
</div>
<p style={{ margin: "-4px 0 12px", color: "#55555a", fontSize: "15px" }}>Tous les métiers avec Entreprise.</p>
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
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button className={"m-press"} type={"button"} onClick={v.d1} aria-pressed={v.d1P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d1Bg}`, color: `${v.d1Ink}` }}>Isère</button>
<button className={"m-press"} type={"button"} onClick={v.d2} aria-pressed={v.d2P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d2Bg}`, color: `${v.d2Ink}` }}>Savoie</button>
<button className={"m-press"} type={"button"} onClick={v.d3} aria-pressed={v.d3P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d3Bg}`, color: `${v.d3Ink}` }}>Haute-Savoie</button>
<button className={"m-press"} type={"button"} onClick={v.d4} aria-pressed={v.d4P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d4Bg}`, color: `${v.d4Ink}` }}>Drôme</button>
<button className={"m-press"} type={"button"} onClick={v.d5} aria-pressed={v.d5P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d5Bg}`, color: `${v.d5Ink}` }}>Rhône</button>
<button className={"m-press"} type={"button"} onClick={v.d6} aria-pressed={v.d6P} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", background: `${v.d6Bg}`, color: `${v.d6Ink}` }}>Hautes-Alpes</button>
</div>
<button className={"m-press"} type={"button"} onClick={v.fr} aria-pressed={v.frP} style={{ marginTop: "10px", minHeight: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid #d9d9de", cursor: "pointer", fontWeight: "600", background: `${v.frBg}`, color: `${v.frInk}` }}>Toute la France</button>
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
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Répartition</h2>
</div>
<p style={{ margin: "0 0 8px", color: "#55555a", fontSize: "15px" }}>Chaque chantier va au commercial de sa zone.</p>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "10px" }}>
Lucas
<select style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }}>
<option selected>Isère</option>
<option>Savoie</option>
<option>Drôme</option>
<option>Tous les départements</option>
</select>
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "10px" }}>
Sarah
<select style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }}>
<option>Isère</option>
<option selected>Savoie</option>
<option>Drôme</option>
<option>Tous les départements</option>
</select>
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginTop: "10px" }}>
Karim
<select style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }}>
<option>Isère</option>
<option>Savoie</option>
<option selected>Drôme</option>
<option>Tous les départements</option>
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
<Link href="/espace/entreprise/marche" className={"m-press"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "500", color: "#86868b" }}>
<svg aria-hidden={"true"} width={"23"} height={"23"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 20h16"} />
<path d={"M7 16v-5M12 16V7M17 16v-8"} />
</svg>
<span>Marché</span>
</Link>
<Link href="/espace/entreprise/compte" className={"m-press"} aria-current={"page"} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", minHeight: "54px", textDecoration: "none", fontSize: "11px", fontWeight: "700", color: "#1d1d1f" }}>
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
