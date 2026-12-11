/* Généré par scripts/compile-maquette.mjs à partir de maquette/Legal.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}a:hover{color:#515154}\ninput:focus,button:focus-visible,a:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .25s ease,box-shadow .25s ease}.btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.14)}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n.m-plus{transition:transform .2s ease}.m-root details[open] .m-plus{transform:rotate(45deg)}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function Legal({ v }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div style={{ minHeight: "100vh", background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "17px", lineHeight: "1.55", display: "flex", flexDirection: "column" }}>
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
<header className={"d-only"} style={{ borderBottom: "1px solid #e8e8ed", background: "#ffffff" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
<Link href="/" aria-label={"Amont, retour à l'accueil"} style={{ display: "flex", alignItems: "center", height: "44px" }}>
<Image src={logoNoir} alt={""} style={{ width: "118px", height: "auto", display: "block" }} unoptimized />
</Link>
<nav className={"topnav"} style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", fontSize: "14px" }}>
<Link href="/" style={{ textDecoration: "none", padding: "12px 0" }}>Retour au site</Link>
<Link href="/connexion" style={{ textDecoration: "none", padding: "12px 0" }}>Connexion</Link>
</nav>
</div>
</header>
<main style={{ flex: "1", display: "flex", justifyContent: "center", padding: "96px 24px" }}>
<div style={{ width: "100%", maxWidth: "720px", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", letterSpacing: "-0.03em", lineHeight: "1.1", margin: "0", fontSize: "clamp(34px, 4vw, 48px)" }}>Informations légales</h1>
<p style={{ margin: "0", padding: "14px 18px", background: "#f5f5f7", borderRadius: "10px", fontSize: "15px" }}>Modèle à compléter et à faire valider par un juriste avant la mise en ligne.</p>
<nav style={{ display: "flex", flexWrap: "wrap", gap: "24px", fontSize: "15px" }}>
<a href="#mentions">Mentions légales</a>
<a href="#cgv">CGV</a>
<a href="#confidentialite">Confidentialité</a>
<a href="#contact">Contact</a>
</nav>
</div>
<section id={"mentions"} style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "40px", borderTop: "1px solid #e8e8ed" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", lineHeight: "1.2", margin: "0", fontSize: "28px" }}>Mentions légales</h2>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Éditeur :</strong>
{" [Raison sociale], [forme juridique], [adresse], SIRET [numéro]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Responsable de la publication :</strong>
{" [Prénom Nom]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Hébergeur :</strong>
{" [Nom, adresse et téléphone de l'hébergeur]."}
</p>
</section>
<section id={"cgv"} style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "40px", borderTop: "1px solid #e8e8ed" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", lineHeight: "1.2", margin: "0", fontSize: "28px" }}>Conditions générales de vente</h2>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Formules :</strong>
{" Essentiel, Pro et Entreprise, prix [HT ou TTC] par mois."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Paiement :</strong>
{" [Mode de paiement et date de prélèvement]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Résiliation :</strong>
{" [Conditions de résiliation à définir]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Usage des données :</strong>
{" l'abonné s'engage à contacter les particuliers par courrier uniquement, avec les mentions obligatoires, et à respecter les refus."}
</p>
</section>
<section id={"confidentialite"} style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "40px", borderTop: "1px solid #e8e8ed" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", lineHeight: "1.2", margin: "0", fontSize: "28px" }}>Confidentialité</h2>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Données des abonnés :</strong>
{" [Données collectées, finalité, durée de conservation]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Données des particuliers :</strong>
{" [Source publique, base légale, durée de conservation]."}
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Vos droits :</strong>
{" accès, rectification et opposition, à exercer à "}
<a href="mailto:amont.pro38@gmail.com">amont.pro38@gmail.com</a>
{" ou sur la page "}
<Link href="/retirer-mon-adresse">Retirer mon adresse</Link>
.
</p>
</section>
<section id={"contact"} style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "40px", borderTop: "1px solid #e8e8ed" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", lineHeight: "1.2", margin: "0", fontSize: "28px" }}>Contact</h2>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Email :</strong>
{" "}
<a href="mailto:amont.pro38@gmail.com">amont.pro38@gmail.com</a>
</p>
<p style={{ margin: "0", color: "#55555a" }}>
<strong style={{ color: "#1d1d1f" }}>Téléphone :</strong>
{" [Téléphone]"}
</p>
</section>
</div>
</main>
<footer className={"d-only"} style={{ marginTop: "auto", borderTop: "1px solid #e8e8ed", background: "#ffffff" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "28px 24px", display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "space-between", fontSize: "13px", color: "#66666b" }}>
<span>
{"© Amont · "}
<Link href="/informations-legales#contact" style={{ color: "#66666b" }}>Contact</Link>
</span>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
<Link href="/informations-legales" style={{ color: "#66666b" }}>Mentions légales</Link>
<Link href="/informations-legales" style={{ color: "#66666b" }}>CGV</Link>
<Link href="/informations-legales" style={{ color: "#66666b" }}>Confidentialité</Link>
<Link href="/retirer-mon-adresse" style={{ color: "#66666b" }}>Retirer mon adresse</Link>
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
