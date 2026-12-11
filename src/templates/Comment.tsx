/* Généré par scripts/compile-maquette.mjs à partir de maquette/Comment.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import motAmont from "@/assets/mot-amont.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nhtml{scroll-behavior:smooth}\nbody{margin:0}\na{color:#1d1d1f}a:hover{color:#515154}\n@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.anim,.anim *{transition:none!important}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n.m-plus{transition:transform .2s ease}.m-root details[open] .m-plus{transform:rotate(45deg)}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function Comment({ v }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div style={{ background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "17px", lineHeight: "1.55" }}>
<div className={"m-only m-root"} style={{ minHeight: "0" }}>
<header style={{ position: "sticky", top: "0", zIndex: "40", height: "60px", padding: "0 10px 0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.92)", borderBottom: "1px solid #e8e8ed", backdropFilter: "saturate(180%) blur(16px)", WebkitBackdropFilter: "saturate(180%) blur(16px)" }}>
<Link href="/#m-haut" aria-label={"Amont, accueil"} style={{ display: "flex", alignItems: "center", height: "44px" }}>
<Image src={logoNoir} alt={""} style={{ width: "104px", height: "auto", display: "block" }} unoptimized />
</Link>
<div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
<Link href="/#m-essai" className={"m-press"} style={{ display: "inline-flex", alignItems: "center", height: "36px", padding: "0 14px", borderRadius: "8px", background: "#1d1d1f", color: "#ffffff", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>Exemple gratuit</Link>
{" "}
<button className={"m-press"} type={"button"} aria-label={"Ouvrir le menu"} onClick={v.m_openMenu} style={{ width: "44px", height: "44px", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
<svg aria-hidden={"true"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"}>
<path d={"M4 7h16M4 12h16M4 17h16"} />
</svg>
</button>
</div>
</header>
{!!v.m_menu && (<div className={"m-in"} role={"dialog"} aria-label={"Menu"} style={{ position: "fixed", inset: "0", zIndex: "60", background: "#ffffff", display: "flex", flexDirection: "column", padding: "0 20px calc(24px + env(safe-area-inset-bottom))" }}>
<div style={{ height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
<Image src={logoNoir} alt={"Amont"} style={{ width: "104px", height: "auto", display: "block" }} unoptimized />
<button className={"m-press"} type={"button"} aria-label={"Fermer le menu"} onClick={v.m_closeMenu} style={{ width: "44px", height: "44px", marginRight: "-10px", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
<svg aria-hidden={"true"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"}>
<path d={"M6 6l12 12M18 6 6 18"} />
</svg>
</button>
</div>
<nav aria-label={"Menu"} style={{ marginTop: "16px" }}>
<Link href="/#m-haut" className={"m-press"} style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #e8e8ed", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", textDecoration: "none", color: "#1d1d1f" }}>Accueil</Link>
<Link href="/comment-ca-marche" className={"m-press"} style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #e8e8ed", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", textDecoration: "none", color: "#1d1d1f" }}>Comment ça marche</Link>
<Link href="/exemple-de-fiche" className={"m-press"} style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #e8e8ed", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", textDecoration: "none", color: "#1d1d1f" }}>Exemple de fiche</Link>
<Link href="/#m-tarif" className={"m-press"} style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #e8e8ed", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", textDecoration: "none", color: "#1d1d1f" }}>Tarifs</Link>
<Link href="/connexion" className={"m-press"} style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #e8e8ed", fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "28px", textDecoration: "none", color: "#1d1d1f" }}>Connexion</Link>
</nav>
<div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
<Link href="/#m-essai" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Recevoir un exemple</Link>
{" "}
<Link href="/inscription" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#f5f5f7", color: "#1d1d1f", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Créer un compte</Link>
</div>
</div>)}
</div>
<div ref={v.topMark} aria-hidden={"true"} style={{ height: "1px", marginBottom: "-1px" }} />
<header className={"d-only"} style={{ position: "sticky", top: "0", zIndex: "10", background: "#ffffff", borderBottom: "1px solid #e8e8ed", boxShadow: `${v.barShadow}`, transition: "box-shadow 0.5s ease" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
<Link href="/" aria-label={"Amont, retour à l'accueil"} style={{ display: "flex", alignItems: "center", minWidth: "144px", height: "44px" }}>
<Image src={symbole} className={"anim"} alt={""} style={{ height: "20px", width: "auto", display: "block", transformOrigin: "left center", transform: `${v.symbolMove}`, transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }} unoptimized />
{" "}
<Image src={motAmont} className={"anim"} alt={""} style={{ height: "20px", width: "auto", display: "block", opacity: `${v.wordOpacity}`, transform: `${v.wordMove}`, transition: "opacity 0.4s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }} unoptimized />
</Link>
<nav className={"topnav"} style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", fontSize: "14px" }}>
<Link href="/" style={{ textDecoration: "none", padding: "12px 0" }}>Accueil</Link>
{" "}
<Link href="/comment-ca-marche" aria-current={"page"} style={{ textDecoration: "none", padding: "12px 0", fontWeight: "600" }}>Comment ça marche</Link>
{" "}
<Link href="/exemple-de-fiche" style={{ textDecoration: "none", padding: "12px 0" }}>Exemple de fiche</Link>
{" "}
<Link href="/#tarif" style={{ textDecoration: "none", padding: "12px 0" }}>Tarif</Link>
{" "}
<Link href="/connexion" style={{ textDecoration: "none", padding: "12px 0" }}>Connexion</Link>
{" "}
<Link href="/#essai" style={{ textDecoration: "none", background: "#1d1d1f", color: "#ffffff", padding: "11px 18px", borderRadius: "6px", fontWeight: "500" }}>Recevoir un exemple</Link>
</nav>
</div>
</header>
<section style={{ maxWidth: "920px", margin: "0 auto", padding: "120px 24px 96px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
<h1 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5.4vw, 68px)", lineHeight: "1.06", letterSpacing: "-0.035em" }}>De la mairie à votre boîte mail.</h1>
<p style={{ margin: "0", maxWidth: "560px", fontSize: "21px", lineHeight: "1.5", color: "#55555a" }}>Quatre étapes pour arriver chez le client pendant qu'il prépare ses travaux.</p>
</section>
<section style={{ background: "#f5f5f7" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
<div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontSize: "15px", fontWeight: "600", color: "#66666b" }}>Étape 1</div>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Nous repérons le projet.</h2>
<p style={{ margin: "0", fontSize: "20px", color: "#55555a" }}>Les demandes de travaux publiées par les mairies et la base officielle des permis.</p>
</div>
<div style={{ flex: "1 1 400px", minWidth: "0", background: "#ffffff", border: "1px solid #d9d9de", borderRadius: "14px", boxShadow: "0 30px 80px rgba(0,0,0,0.10)", overflow: "hidden" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "16px 24px", borderBottom: "1px solid #e8e8ed", fontSize: "14px" }}>
<span style={{ fontWeight: "600" }}>Avis de dépôt</span>
<span style={{ color: "#66666b" }}>Publié par la mairie</span>
</div>
<div style={{ padding: "8px 24px 20px" }}>
<div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", padding: "16px 0", borderBottom: "1px solid #e8e8ed" }}>
<span style={{ color: "#66666b" }}>Commune</span>
<span style={{ fontWeight: "600" }}>Grenoble</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", padding: "16px 0", borderBottom: "1px solid #e8e8ed" }}>
<span style={{ color: "#66666b" }}>Projet</span>
<span style={{ fontWeight: "600" }}>Piscine</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", padding: "16px 0", borderBottom: "1px solid #e8e8ed" }}>
<span style={{ color: "#66666b" }}>Adresse</span>
<span style={{ fontWeight: "600" }}>Rue des Tilleuls</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", padding: "16px 0" }}>
<span style={{ color: "#66666b" }}>État</span>
<span style={{ fontWeight: "600" }}>En cours d'instruction</span>
</div>
</div>
</div>
</div>
</section>
<section>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexWrap: "wrap-reverse", gap: "64px", alignItems: "center" }}>
<div style={{ flex: "1 1 400px", minWidth: "0", background: "#ffffff", border: "1px solid #d9d9de", borderRadius: "14px", boxShadow: "0 30px 80px rgba(0,0,0,0.10)", padding: "32px", display: "flex", flexDirection: "column", gap: "28px" }}>
<div>
<div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "12px" }}>Travaux</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ background: "#1d1d1f", color: "#ffffff", padding: "10px 16px", borderRadius: "6px" }}>Piscine</span>
{" "}
<span style={{ background: "#1d1d1f", color: "#ffffff", padding: "10px 16px", borderRadius: "6px" }}>Extension</span>
{" "}
<span style={{ background: "#f5f5f7", padding: "10px 16px", borderRadius: "6px" }}>Maison neuve</span>
{" "}
<span style={{ background: "#f5f5f7", padding: "10px 16px", borderRadius: "6px" }}>Garage</span>
</div>
</div>
<div>
<div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "12px" }}>Communes</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ background: "#1d1d1f", color: "#ffffff", padding: "10px 16px", borderRadius: "6px" }}>Meylan</span>
{" "}
<span style={{ background: "#1d1d1f", color: "#ffffff", padding: "10px 16px", borderRadius: "6px" }}>Saint-Égrève</span>
{" "}
<span style={{ background: "#f5f5f7", padding: "10px 16px", borderRadius: "6px" }}>Échirolles</span>
</div>
</div>
</div>
<div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontSize: "15px", fontWeight: "600", color: "#66666b" }}>Étape 2</div>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Vous choisissez.</h2>
<p style={{ margin: "0", fontSize: "20px", color: "#55555a" }}>Vos travaux et vos communes. Le reste ne vous est jamais envoyé.</p>
</div>
</div>
</section>
<section style={{ background: "#f5f5f7" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
<div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontSize: "15px", fontWeight: "600", color: "#66666b" }}>Étape 3</div>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Vous recevez l'alerte.</h2>
<p style={{ margin: "0", fontSize: "20px", color: "#55555a" }}>Un email court avec le projet, la rue et la commune.</p>
</div>
<div style={{ flex: "1 1 400px", minWidth: "0", background: "#ffffff", border: "1px solid #d9d9de", borderRadius: "14px", boxShadow: "0 30px 80px rgba(0,0,0,0.10)", overflow: "hidden" }}>
<div style={{ padding: "20px 24px", borderBottom: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "14px", color: "#66666b" }}>De : Amont</div>
<div style={{ fontWeight: "600", fontSize: "20px", marginTop: "4px" }}>1 nouveau chantier près de vous</div>
</div>
<div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
<div>
Bonjour,
<br />
Un projet correspond à vos critères.
</div>
<div style={{ alignSelf: "stretch", background: "#f5f5f7", borderRadius: "10px", padding: "16px 20px" }}>
<div style={{ fontWeight: "600" }}>Piscine</div>
<div style={{ color: "#55555a" }}>Rue des Tilleuls, Grenoble</div>
</div>
<div style={{ background: "#1d1d1f", color: "#ffffff", padding: "13px 22px", borderRadius: "6px", fontWeight: "600", fontSize: "15px" }}>Voir la fiche</div>
</div>
</div>
</div>
</section>
<section>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexWrap: "wrap-reverse", gap: "64px", alignItems: "center" }}>
<div style={{ flex: "1 1 400px", minWidth: "0", background: "#ffffff", border: "1px solid #d9d9de", borderRadius: "14px", boxShadow: "0 30px 80px rgba(0,0,0,0.10)", padding: "40px", display: "flex", flexDirection: "column", gap: "16px", fontSize: "15px" }}>
<div style={{ fontSize: "13px", color: "#66666b" }}>Exemple de courrier</div>
<div style={{ fontWeight: "600" }}>Votre projet de piscine</div>
<div>Madame, Monsieur,</div>
<div>Pisciniste près de chez vous, je peux vous proposer un devis gratuit pour votre projet.</div>
<div>Votre entreprise · Votre téléphone</div>
<div style={{ borderTop: "1px solid #e8e8ed", paddingTop: "16px", fontSize: "13px", color: "#55555a" }}>Adresse issue d'un avis publié en mairie de Grenoble. Pour ne plus recevoir de courrier : page « Retirer mon adresse » sur le site d'Amont.</div>
</div>
<div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontSize: "15px", fontWeight: "600", color: "#66666b" }}>Étape 4</div>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Vous écrivez au propriétaire.</h2>
<p style={{ margin: "0", fontSize: "20px", color: "#55555a" }}>Un courrier à votre nom, qui dit d'où vient l'adresse et comment refuser.</p>
</div>
</div>
</section>
<section style={{ background: "#f5f5f7", textAlign: "center" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "56px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Votre longueur d'avance.</h2>
<ol style={{ listStyle: "none", margin: "0", padding: "0", width: "100%", display: "flex", flexWrap: "wrap", gap: "24px", textAlign: "left" }}>
<li style={{ flex: "1 1 240px", background: "#ffffff", borderRadius: "14px", padding: "28px" }}>
<div style={{ fontWeight: "600", fontSize: "20px" }}>Dépôt en mairie</div>
<div style={{ color: "#55555a" }}>Le particulier dépose son dossier.</div>
</li>
<li style={{ flex: "1 1 240px", background: "#1d1d1f", color: "#ffffff", borderRadius: "14px", padding: "28px" }}>
<div style={{ fontWeight: "600", fontSize: "20px" }}>Votre alerte Amont</div>
<div style={{ color: "#c7c7cc" }}>Dès que la mairie publie l'avis.</div>
</li>
<li style={{ flex: "1 1 240px", background: "#ffffff", borderRadius: "14px", padding: "28px" }}>
<div style={{ fontWeight: "600", fontSize: "20px" }}>Autorisation</div>
<div style={{ color: "#55555a" }}>Souvent 1 à 3 mois après le dépôt.</div>
</li>
</ol>
<p style={{ margin: "0", fontSize: "14px", color: "#66666b" }}>L'alerte au dépôt concerne les communes qui publient leurs avis. Ailleurs, vous êtes alerté à l'autorisation.</p>
</div>
</section>
<section style={{ maxWidth: "640px", margin: "0 auto", padding: "120px 24px" }}>
<h2 style={{ margin: "0 0 40px", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em", textAlign: "center" }}>Vos questions.</h2>
<details open style={{ borderTop: "1px solid #d9d9de", padding: "20px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "44px" }}>D'où viennent les informations ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Des avis publiés par les mairies et de la base officielle des permis.</p>
</details>
<details style={{ borderTop: "1px solid #d9d9de", padding: "20px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "44px" }}>Ai-je le droit d'écrire au propriétaire ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Par courrier, avec les mentions obligatoires et en respectant les refus.</p>
</details>
<details style={{ borderTop: "1px solid #d9d9de", borderBottom: "1px solid #d9d9de", padding: "20px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "44px" }}>Comment arrêter l'abonnement ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Sans engagement : vous résiliez en deux clics depuis votre compte, et l'abonnement s'arrête à la fin du mois en cours.</p>
</details>
</section>
<section style={{ background: "#1d1d1f", color: "#ffffff", textAlign: "center" }}>
<div style={{ maxWidth: "880px", margin: "0 auto", padding: "120px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Voyez ce qui se prépare chez vous.</h2>
<Link href="/#essai" style={{ textDecoration: "none", background: "#ffffff", color: "#1d1d1f", padding: "16px 28px", borderRadius: "6px", fontWeight: "600" }}>Recevoir un exemple</Link>
</div>
</section>
<footer className={"d-only"}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "36px 24px", display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "space-between", alignItems: "center" }}>
<Image src={logoNoir} alt={"Amont"} style={{ width: "110px", height: "auto", display: "block" }} unoptimized />
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px", fontSize: "13px", color: "#66666b" }}>
<Link href="/informations-legales#mentions" style={{ color: "#66666b" }}>Mentions légales</Link>
<Link href="/informations-legales#cgv" style={{ color: "#66666b" }}>CGV</Link>
<Link href="/informations-legales#confidentialite" style={{ color: "#66666b" }}>Confidentialité</Link>
<Link href="/retirer-mon-adresse" style={{ color: "#66666b" }}>Retirer mon adresse</Link>
<a href="mailto:amont.pro38@gmail.com" style={{ color: "#66666b" }}>amont.pro38@gmail.com</a>
</div>
</div>
</footer>
<div className={"m-only m-root"} style={{ minHeight: "0" }}>
<footer style={{ padding: "36px 20px calc(36px + env(safe-area-inset-bottom))", borderTop: "1px solid #e8e8ed", background: "#ffffff" }}>
<Image src={logoNoir} alt={"Amont"} style={{ width: "92px", height: "auto", display: "block" }} unoptimized />
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", marginTop: "22px" }}>
<Link href="/comment-ca-marche" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Comment ça marche</Link>
<Link href="/exemple-de-fiche" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Exemple de fiche</Link>
<Link href="/informations-legales#mentions" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Mentions légales</Link>
<Link href="/informations-legales#cgv" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>CGV</Link>
<Link href="/informations-legales#confidentialite" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Confidentialité</Link>
<Link href="/retirer-mon-adresse" style={{ color: "#55555a", fontSize: "14px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Retirer mon adresse</Link>
</div>
<a href="mailto:amont.pro38@gmail.com" style={{ display: "inline-block", marginTop: "18px", color: "#1d1d1f", fontWeight: "600", fontSize: "14px" }}>amont.pro38@gmail.com</a>
</footer>
</div>
</div>
    </>
  );
}
