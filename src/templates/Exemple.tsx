/* Généré par scripts/compile-maquette.mjs à partir de maquette/Exemple.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import symbole from "@/assets/symbole-aligne.png";
import motAmont from "@/assets/mot-amont.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nhtml{scroll-behavior:smooth}\nbody{margin:0}\na{color:#1d1d1f}a:hover{color:#515154}\n@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.anim,.anim *{transition:none!important}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n.m-plus{transition:transform .2s ease}.m-root details[open] .m-plus{transform:rotate(45deg)}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function Exemple({ v }: { v: Vals; names: string[] }) {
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
<Link href="/comment-ca-marche" style={{ textDecoration: "none", padding: "12px 0" }}>Comment ça marche</Link>
{" "}
<Link href="/exemple-de-fiche" aria-current={"page"} style={{ textDecoration: "none", padding: "12px 0", fontWeight: "600" }}>Exemple de fiche</Link>
{" "}
<Link href="/#tarif" style={{ textDecoration: "none", padding: "12px 0" }}>Tarif</Link>
{" "}
<Link href="/connexion" style={{ textDecoration: "none", padding: "12px 0" }}>Connexion</Link>
{" "}
<Link href="/#essai" style={{ textDecoration: "none", background: "#1d1d1f", color: "#ffffff", padding: "11px 18px", borderRadius: "6px", fontWeight: "500" }}>Recevoir un exemple</Link>
</nav>
</div>
</header>
<section style={{ maxWidth: "920px", margin: "0 auto", padding: "104px 24px 64px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", textAlign: "center" }}>
<Link href="/#fiche" style={{ fontSize: "15px", padding: "8px 0" }}>‹ Retour à l'accueil</Link>
<h1 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5.4vw, 64px)", lineHeight: "1.06", letterSpacing: "-0.035em" }}>Exemple de fiche chantier.</h1>
<p style={{ margin: "0", maxWidth: "620px", fontSize: "21px", lineHeight: "1.5", color: "#55555a" }}>Voici ce que vous ouvrez quand une alerte arrive. Chaque chantier a sa fiche, mise à jour jusqu'au début des travaux.</p>
</section>
<section aria-label={"Fiche chantier d'exemple"} style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 120px" }}>
<div style={{ border: "1px solid #d9d9de", borderRadius: "14px", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.12)", background: "#ffffff" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "16px 22px", borderBottom: "1px solid #e8e8ed", fontSize: "14px" }}>
<span style={{ fontWeight: "600" }}>Fiche chantier n° 1</span>
<span style={{ color: "#66666b" }}>Reçue ce matin</span>
</div>
<div style={{ display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "3 1 440px", minWidth: "0", padding: "32px", display: "flex", flexDirection: "column", gap: "26px", borderRight: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: "#1d1d1f", color: "#ffffff" }}>Nouveau</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>Déposé hier</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>À 6 km de vous</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>Pas encore autorisé</span>
</div>
<div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "32px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Piscine enterrée de 32 m²</div>
<div style={{ marginTop: "6px", color: "#55555a" }}>12 rue des Tilleuls, 38240 Meylan</div>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Ce que dit l'avis</div>
<p style={{ margin: "0", padding: "16px 18px", background: "#f5f5f7", borderRadius: "10px" }}>« Construction d'une piscine enterrée de 32 m² avec local technique enterré et plage en pierre naturelle. »</p>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Le dossier</div>
<dl style={{ margin: "0", display: "grid", gridTemplateColumns: "minmax(130px, auto) 1fr", gap: "10px 24px", fontSize: "15px" }}>
<dt style={{ color: "#55555a" }}>Référence</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>PC 038 229 26 00012</dd>
<dt style={{ color: "#55555a" }}>Type de demande</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>Permis de construire</dd>
<dt style={{ color: "#55555a" }}>Nature</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>Piscine enterrée et local technique</dd>
<dt style={{ color: "#55555a" }}>Surface créée</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>32 m²</dd>
<dt style={{ color: "#55555a" }}>Terrain</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>820 m²</dd>
<dt style={{ color: "#55555a" }}>Parcelle</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>AB 112</dd>
<dt style={{ color: "#55555a" }}>Demandeur</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>Particulier, habite sur place</dd>
<dt style={{ color: "#55555a" }}>Architecte</dt>
<dd style={{ margin: "0", fontWeight: "500" }}>Aucun</dd>
</dl>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Ce qu'il y a à prendre</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Terrassement</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Bassin</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Filtration</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Local technique</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Plage et margelles</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Clôture de sécurité</span>
<span style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "20px", background: "#f5f5f7" }}>Éclairage</span>
</div>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Pour votre métier</div>
<p style={{ margin: "0", fontSize: "15px" }}>Le propriétaire compare encore les devis. Écrivez lui avant la décision de la mairie et montrez une piscine que vous avez faite près de chez lui.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", background: "#1d1d1f", color: "#ffffff" }}>Préparer le courrier</span>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff" }}>Itinéraire</span>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff" }}>Street View</span>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff" }}>Cadastre</span>
<span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "600", border: "1px solid #d9d9de", background: "#ffffff" }}>Mairie, service urbanisme</span>
</div>
</div>
<div style={{ flex: "2 1 320px", minWidth: "0", padding: "32px", display: "flex", flexDirection: "column", gap: "28px", background: "#fbfbfd" }}>
<div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid #e8e8ed" }}>
<svg viewBox={"160 100 320 200"} role={"img"} aria-label={"Situation du chantier, illustrative"} style={{ display: "block", width: "100%", height: "auto" }}>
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
<g transform={"translate(350 190) scale(1.3)"}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"2.5"} />
</g>
</svg>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Chronologie</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "12px", height: "12px", marginTop: "6px", borderRadius: "50%", border: "2px solid #1d1d1f", background: "#1d1d1f" }} />
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Dépôt en mairie</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>9 déc.</span>
</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "12px", height: "12px", marginTop: "6px", borderRadius: "50%", border: "2px solid #1d1d1f", background: "#1d1d1f" }} />
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Avis publié par la mairie</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>9 déc.</span>
</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "12px", height: "12px", marginTop: "6px", borderRadius: "50%", border: "2px solid #1d1d1f", background: "#1d1d1f" }} />
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Votre alerte Amont</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>9 déc., le jour même</span>
</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "12px", height: "12px", marginTop: "6px", borderRadius: "50%", border: "2px solid #1d1d1f", background: "#ffffff" }} />
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Décision de la mairie</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>attendue vers mars</span>
</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<span aria-hidden={"true"} style={{ flex: "0 0 auto", width: "12px", height: "12px", marginTop: "6px", borderRadius: "50%", border: "2px solid #1d1d1f", background: "#ffffff" }} />
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Début des travaux</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>dans les 3 ans après l'accord</span>
</span>
</li>
</ol>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Les signaux</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
<li style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Particulier qui habite sur place</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Il choisit seul ses entreprises et il est facile à joindre par courrier.</span>
</li>
<li style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Aucun architecte au dossier</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Personne ne lui a encore recommandé de pisciniste.</span>
</li>
<li style={{ padding: "10px 0", borderTop: "1px solid #e8e8ed" }}>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Projet pas encore autorisé</span>
<span style={{ display: "block", fontSize: "14px", color: "#55555a" }}>Il compare encore les devis : vous arrivez au bon moment.</span>
</li>
</ul>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Mon suivi</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
<span style={{ fontSize: "13px", fontWeight: "600", padding: "6px 12px", borderRadius: "6px", background: "#1d1d1f", color: "#ffffff" }}>À contacter</span>
<span style={{ fontSize: "13px", fontWeight: "600", padding: "6px 12px", borderRadius: "6px", border: "1px solid #d9d9de" }}>Contacté</span>
<span style={{ fontSize: "13px", fontWeight: "600", padding: "6px 12px", borderRadius: "6px", border: "1px solid #d9d9de" }}>Devis envoyé</span>
<span style={{ fontSize: "13px", fontWeight: "600", padding: "6px 12px", borderRadius: "6px", border: "1px solid #d9d9de" }}>Gagné</span>
</div>
<div style={{ marginTop: "10px", padding: "10px 12px", border: "1px solid #e8e8ed", borderRadius: "6px", background: "#ffffff", fontSize: "14px", color: "#86868b" }}>Ajouter une note : rappeler en janvier…</div>
</div>
<div>
<div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", color: "#86868b", marginBottom: "10px" }}>Près de ce chantier</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
<li style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>
<span>
<span style={{ fontWeight: "600" }}>Piscine hors sol</span>
<span style={{ color: "#55555a" }}>{" · Meylan"}</span>
</span>
<span style={{ color: "#55555a" }}>1,2 km</span>
</li>
<li style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>
<span>
<span style={{ fontWeight: "600" }}>Extension et terrasse</span>
<span style={{ color: "#55555a" }}>{" · Montbonnot"}</span>
</span>
<span style={{ color: "#55555a" }}>2,8 km</span>
</li>
</ul>
</div>
</div>
</div>
</div>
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
