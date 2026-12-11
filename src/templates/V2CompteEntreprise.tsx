/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2CompteEntreprise.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2CompteEntreprise({ v }: { v: Vals; names: string[] }) {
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
<Link href="/espace/entreprise/criteres" className={"nav"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", color: "#55555a" }}>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M4 7h9M17 7h3M4 17h3M11 17h9"} />
<circle cx={"15"} cy={"7"} r={"2"} />
<circle cx={"9"} cy={"17"} r={"2"} />
</svg>
<span>Mes critères</span>
</Link>
<Link href="/espace/entreprise/compte" aria-current={"page"} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", textDecoration: "none", fontSize: "15px", background: "#ffffff", fontWeight: "600", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", color: "#1d1d1f" }}>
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
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "40px", lineHeight: "1.1" }}>Mon compte</h1>
<p style={{ margin: "8px 0 0", fontSize: "17px", color: "#55555a" }}>Lucas, Dauphiné Bâtiment</p>
</div>
</div>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Ma formule</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Changez quand vous voulez, sans frais.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<div style={{ flex: "1 1 150px", padding: "20px", borderRadius: "12px", border: "1px solid #d9d9de", display: "flex", flexDirection: "column", gap: "6px" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<span style={{ fontWeight: "600" }}>Essentiel</span>
</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>
24,99 €
<span style={{ fontSize: "14px", fontWeight: "500", color: "#55555a" }}>{" / mois"}</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>1 métier, 20 km</div>
<Link href="/espace/essentiel/compte" className={"btn"} style={{ marginTop: "8px", alignSelf: "flex-start", textDecoration: "none", fontSize: "14px", fontWeight: "600", padding: "8px 14px", borderRadius: "6px", border: "1px solid #d9d9de" }}>Passer en Essentiel</Link>
</div>
<div style={{ flex: "1 1 150px", padding: "20px", borderRadius: "12px", border: "1px solid #d9d9de", display: "flex", flexDirection: "column", gap: "6px" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<span style={{ fontWeight: "600" }}>Pro</span>
</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>
49,99 €
<span style={{ fontSize: "14px", fontWeight: "500", color: "#55555a" }}>{" / mois"}</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>3 métiers, 50 km, suivi</div>
<Link href="/espace/pro/compte" className={"btn"} style={{ marginTop: "8px", alignSelf: "flex-start", textDecoration: "none", fontSize: "14px", fontWeight: "600", padding: "8px 14px", borderRadius: "6px", border: "1px solid #d9d9de" }}>Passer en Pro</Link>
</div>
<div style={{ flex: "1 1 150px", padding: "20px", borderRadius: "12px", border: "2px solid #1d1d1f", display: "flex", flexDirection: "column", gap: "6px" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<span style={{ fontWeight: "600" }}>Entreprise</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "3px 9px", borderRadius: "20px", whiteSpace: "nowrap", background: "#1d1d1f", color: "#ffffff" }}>Actuelle</span>
</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "26px" }}>
189,99 €
<span style={{ fontSize: "14px", fontWeight: "500", color: "#55555a" }}>{" / mois"}</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a" }}>Tous les métiers, 5 utilisateurs</div>
</div>
</div>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Mon équipe</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>3 utilisateurs sur 5.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Lucas (vous)</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>lucas@dauphine-batiment.fr</span>
</span>
<span style={{ fontSize: "14px", color: "#55555a" }}>Administrateur</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Sarah</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>sarah@dauphine-batiment.fr</span>
</span>
<span style={{ fontSize: "14px", color: "#55555a" }}>Commerciale, Savoie</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Karim</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>karim@dauphine-batiment.fr</span>
</span>
<span style={{ fontSize: "14px", color: "#55555a" }}>Commercial, Drôme</span>
</div>
<button className={"btn"} type={"button"} style={{ marginTop: "14px", minHeight: "42px", padding: "0 16px", borderRadius: "6px", border: "1px solid #d9d9de", background: "#ffffff", cursor: "pointer", fontWeight: "600" }}>Inviter un collègue</button>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Mon entreprise</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Ces informations apparaissent sur vos courriers.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "520px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Entreprise
<input type={"text"} defaultValue={"Dauphiné Bâtiment"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", flex: "1 1 180px" }}>
SIRET
<input type={"text"} placeholder={"Numéro SIRET"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", flex: "1 1 180px" }}>
Téléphone
<input type={"tel"} placeholder={"Téléphone"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Adresse
<input type={"text"} placeholder={"Adresse de l'entreprise"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
</div>
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Facturation</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Sans engagement. Résiliable dès le mois prochain.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<p style={{ margin: "0", color: "#55555a" }}>Formule Entreprise, 189,99 € par mois. Prochaine facture le 11 janvier. Moyen de paiement : carte bancaire.</p>
{!!v.active && (<div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", marginTop: "16px" }}>
<Link href="/espace/entreprise/compte" style={{ fontWeight: "600", fontSize: "15px" }}>Voir mes factures</Link>
<button type={"button"} onClick={v.askCancel} style={{ border: "0", background: "none", padding: "8px 0", cursor: "pointer", fontSize: "15px", color: "#55555a", textDecoration: "underline" }}>Résilier mon abonnement</button>
</div>)}
{!!v.asking && (<div className={"fade"} style={{ marginTop: "16px", padding: "20px", border: "1px solid #d9d9de", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ fontWeight: "600" }}>Résilier votre abonnement ?</div>
<p style={{ margin: "0", color: "#55555a" }}>Votre abonnement s'arrête le 31 décembre. Vous gardez l'accès à vos chantiers jusque là, et vous ne serez plus prélevé.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<button className={"btn"} type={"button"} onClick={v.confirmCancel} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 28px", border: "0", borderRadius: "8px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", cursor: "pointer", textDecoration: "none", minHeight: "44px" }}>Confirmer la résiliation</button>
<button type={"button"} onClick={v.keep} style={{ minHeight: "44px", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "8px", background: "#ffffff", cursor: "pointer", fontWeight: "600" }}>Garder mon abonnement</button>
</div>
</div>)}
{!!v.cancelled && (<div className={"fade"} role={"status"} style={{ marginTop: "16px", padding: "16px 20px", background: "#f5f5f7", borderRadius: "10px" }}>
<div style={{ fontWeight: "600" }}>Résiliation confirmée</div>
<p style={{ margin: "4px 0 0", color: "#55555a" }}>Votre accès reste ouvert jusqu'au 31 décembre. Un email de confirmation vous a été envoyé.</p>
<button type={"button"} onClick={v.undo} style={{ marginTop: "8px", border: "0", background: "none", padding: "4px 0", cursor: "pointer", fontWeight: "600", textDecoration: "underline" }}>Annuler la résiliation</button>
</div>)}
</div>
</section>
<section style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", padding: "32px 0", borderTop: "1px solid #e8e8ed" }}>
<div style={{ flex: "0 0 240px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "600", fontSize: "20px" }}>Sécurité</h2>
<p style={{ margin: "6px 0 0", fontSize: "15px", color: "#55555a" }}>Mot de passe et connexion.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<Link href="/espace/entreprise/compte" className={"btn"} style={{ display: "inline-flex", alignItems: "center", minHeight: "42px", padding: "0 16px", borderRadius: "6px", border: "1px solid #d9d9de", textDecoration: "none", fontWeight: "600" }}>Changer de mot de passe</Link>
{" "}
<Link href="/" style={{ marginLeft: "16px", fontWeight: "600" }}>Se déconnecter</Link>
</div>
</section>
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
<div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
<span aria-hidden={"true"} style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#1d1d1f", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "22px" }}>L</span>
<div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "24px" }}>Lucas</div>
<div style={{ color: "#55555a" }}>Dauphiné Bâtiment · Entreprise</div>
</div>
</div>
<section style={{ marginTop: "22px" }}>
<Link href="/espace/entreprise/criteres" className={"m-press"} style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "60px", padding: "12px 0", borderTop: "1px solid #e8e8ed", textDecoration: "none", color: "#1d1d1f" }}>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "block", fontWeight: "600" }}>Mes critères</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Métiers, zone, alertes</span>
</span>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#86868b"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"m9 6 6 6-6 6"} />
</svg>
</Link>
<Link href="/espace/entreprise/aide" className={"m-press"} style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "60px", padding: "12px 0", borderTop: "1px solid #e8e8ed", textDecoration: "none", color: "#1d1d1f" }}>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "block", fontWeight: "600" }}>Aide</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Questions fréquentes, nous écrire</span>
</span>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#86868b"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"m9 6 6 6-6 6"} />
</svg>
</Link>
<div style={{ borderTop: "1px solid #e8e8ed" }} />
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Ma formule</h2>
</div>
<p style={{ margin: "-4px 0 12px", color: "#55555a", fontSize: "15px" }}>Changez quand vous voulez, sans frais.</p>
<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ fontWeight: "700" }}>Essentiel</span>
<span style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700" }}>24,99 €</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a", marginTop: "2px" }}>1 métier, 20 km</div>
<Link href="/espace/essentiel/compte" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", marginTop: "12px" }}>Passer en Essentiel</Link>
</div>
<div style={{ background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", padding: "16px", marginBottom: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ fontWeight: "700" }}>Pro</span>
<span style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700" }}>49,99 €</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a", marginTop: "2px" }}>3 métiers, 50 km, suivi</div>
<Link href="/espace/pro/compte" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", minHeight: "44px", marginTop: "12px" }}>Passer en Pro</Link>
</div>
<div style={{ background: "#ffffff", borderRadius: "16px", padding: "16px", marginBottom: "10px", border: "2px solid #1d1d1f" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ fontWeight: "700" }}>Entreprise</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", whiteSpace: "nowrap", background: "#1d1d1f", color: "#ffffff" }}>Actuelle</span>
</div>
<div style={{ fontSize: "14px", color: "#55555a", marginTop: "2px" }}>Tous les métiers, 5 utilisateurs · 189,99 € par mois</div>
</div>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Mon équipe</h2>
<span style={{ fontSize: "14px", color: "#55555a" }}>3 sur 5</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Lucas (vous)</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Administrateur</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Sarah</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Commerciale, Savoie</span>
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600" }}>Karim</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Commercial, Drôme</span>
</span>
</div>
<button className={"m-press"} type={"button"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "50px", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer", marginTop: "10px" }}>Inviter un collègue</button>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Mon entreprise</h2>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Entreprise
<input type={"text"} defaultValue={"Dauphiné Bâtiment"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
SIRET
<input type={"text"} placeholder={"Numéro SIRET"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Téléphone
<input type={"tel"} placeholder={"Téléphone"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Adresse
<input type={"text"} placeholder={"Adresse de l'entreprise"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
</div>
</section>
<section style={{ marginTop: "28px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "21px" }}>Facturation</h2>
</div>
<p style={{ margin: "0", color: "#55555a" }}>Formule Entreprise, 189,99 € par mois. Prochaine facture le 11 janvier. Carte bancaire.</p>
{!!v.active && (<div style={{ marginTop: "8px" }}>
<Link href="/espace/entreprise/compte" className={"m-press"} style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "60px", padding: "12px 0", borderTop: "1px solid #e8e8ed", textDecoration: "none", color: "#1d1d1f" }}>
<span style={{ flex: "1 1 auto", minWidth: "0" }}>
<span style={{ display: "block", fontWeight: "600" }}>Mes factures</span>
</span>
<svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#86868b"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ flex: "0 0 auto" }}>
<path d={"m9 6 6 6-6 6"} />
</svg>
</Link>
<button type={"button"} onClick={v.askCancel} style={{ display: "block", width: "100%", textAlign: "left", minHeight: "52px", padding: "0", border: "0", borderTop: "1px solid #e8e8ed", background: "none", cursor: "pointer", color: "#55555a", fontSize: "16px" }}>Résilier mon abonnement</button>
</div>)}
{!!v.asking && (<div className={"m-in"} style={{ marginTop: "14px", padding: "18px", border: "1px solid #d9d9de", borderRadius: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ fontWeight: "700" }}>Résilier votre abonnement ?</div>
<p style={{ margin: "0", color: "#55555a" }}>Votre abonnement s'arrête le 31 décembre. Vous gardez l'accès jusque là, et vous ne serez plus prélevé.</p>
<button className={"m-press"} type={"button"} onClick={v.confirmCancel} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Confirmer la résiliation</button>
<button className={"m-press"} type={"button"} onClick={v.keep} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "50px", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer" }}>Garder mon abonnement</button>
</div>)}
{!!v.cancelled && (<div className={"m-in"} role={"status"} style={{ marginTop: "14px", padding: "16px", borderRadius: "14px", background: "#f5f5f7" }}>
<div style={{ fontWeight: "700" }}>Résiliation confirmée</div>
<p style={{ margin: "4px 0 6px", color: "#55555a" }}>Votre accès reste ouvert jusqu'au 31 décembre. Un email de confirmation vous a été envoyé.</p>
<button type={"button"} onClick={v.undo} style={{ border: "0", background: "none", padding: "6px 0", cursor: "pointer", fontWeight: "600", textDecoration: "underline" }}>Annuler la résiliation</button>
</div>)}
</section>
<section style={{ marginTop: "28px" }}>
<Link href="/" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "50px", padding: "0 18px", border: "1px solid #d9d9de", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", fontSize: "15px", textDecoration: "none", cursor: "pointer" }}>Se déconnecter</Link>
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
