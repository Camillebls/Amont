/* Généré par scripts/compile-maquette.mjs à partir de maquette/V2Connexion.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import logoNoir from "@/assets/logo-noir.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nbody{margin:0}\na{color:#1d1d1f}\nbutton,input,select{font:inherit;color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}\n.btn{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.btn:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}\n.nav{transition:background-color .15s ease}.nav:hover{background:#ebebef}\n.row{transition:background-color .15s ease}.row:hover{background:#fafafc}\n.fade{animation:fade .35s ease both}@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\ninput[type=range]{accent-color:#1d1d1f}\ng[transform]{transition:transform .25s ease}circle{transition:r .3s ease}\n@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}.fade{animation:none}g[transform],circle{transition:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function V2Connexion({ v }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div>
<div className={"d-only"}>
<div style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "16px", lineHeight: "1.5" }}>
<aside className={"sp-aside"} style={{ flex: "0 1 440px", minWidth: "300px", boxSizing: "border-box", background: "#f5f5f7", padding: "40px 48px", display: "flex", flexDirection: "column", gap: "40px" }}>
<Link href="/" aria-label={"Amont, retour à l'accueil du site"} style={{ display: "block" }}>
<Image src={logoNoir} alt={""} style={{ width: "112px", height: "auto", display: "block" }} unoptimized />
</Link>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1.15" }}>Chaque matin, les nouveaux projets de votre zone.</h2>
<p style={{ margin: "0", color: "#55555a" }}>Connectez vous pour voir vos chantiers, votre suivi et vos relances du jour.</p>
</div>
<div style={{ marginTop: "auto", fontSize: "14px", color: "#55555a" }}>
{"Besoin d'aide ? "}
<a href="mailto:amont.pro38@gmail.com">amont.pro38@gmail.com</a>
</div>
</aside>
<main className={"sp-main"} style={{ flex: "1 1 520px", minWidth: "0", boxSizing: "border-box", padding: "40px 48px 64px", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", justifyContent: "flex-end", fontSize: "15px", color: "#55555a" }}>
{"Pas encore de compte ? "}
<Link href="/inscription" style={{ fontWeight: "600", marginLeft: "6px" }}>Créer un compte</Link>
</div>
<div style={{ flex: "1", display: "flex", justifyContent: "center", paddingTop: "48px" }}>
<div style={{ width: "100%", maxWidth: "560px" }}>
{!!v.notForgot && (<div className={"fade"} style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "420px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "36px", lineHeight: "1.1" }}>Bon retour parmi nous</h1>
<p style={{ margin: "0 0 8px", color: "#55555a", fontSize: "17px" }}>Vos chantiers du jour vous attendent.</p>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Email
<input type={"email"} autoComplete={"email"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
{" "}
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
<span style={{ display: "flex", justifyContent: "space-between" }}>
<span>Mot de passe</span>
<button type={"button"} onClick={v.toForgot} style={{ border: "0", background: "none", padding: "0", cursor: "pointer", fontSize: "14px", fontWeight: "500", textDecoration: "underline" }}>Mot de passe oublié ?</button>
</span>
<input type={"password"} autoComplete={"current-password"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
{" "}
<Link href="/espace/pro/accueil" className={"btn"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 28px", border: "0", borderRadius: "8px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", cursor: "pointer", textDecoration: "none", marginTop: "8px" }}>Se connecter</Link>
</div>)}
{!!v.forgot && (<div className={"fade"} style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "420px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "36px", lineHeight: "1.1" }}>Mot de passe oublié</h1>
<p style={{ margin: "0 0 8px", color: "#55555a", fontSize: "17px" }}>Indiquez votre email, nous vous envoyons un lien pour en choisir un nouveau.</p>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Email
<input type={"email"} autoComplete={"email"} style={{ display: "block", width: "100%", boxSizing: "border-box", height: "50px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "8px", background: "#ffffff" }} />
</label>
{" "}
<button className={"btn"} type={"button"} onClick={v.reset} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 28px", border: "0", borderRadius: "8px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", cursor: "pointer", textDecoration: "none" }}>Envoyer le lien</button>
{!!v.sent && (<p role={"status"} style={{ margin: "0", fontWeight: "600" }}>Lien envoyé. Vérifiez votre boîte mail.</p>)}
<button type={"button"} onClick={v.back} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", border: "0", borderRadius: "8px", background: "none", color: "#1d1d1f", fontWeight: "600", cursor: "pointer", justifyContent: "flex-start", padding: "0" }}>‹ Retour à la connexion</button>
</div>)}
</div>
</div>
</main>
</div>
</div>
<div className={"m-only"}>
<div className={"m-root"} style={{ display: "flex", flexDirection: "column" }}>
<header style={{ height: "60px", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
<Link href="/" aria-label={"Amont, accueil du site"} style={{ display: "flex", alignItems: "center", height: "44px" }}>
<Image src={logoNoir} alt={""} style={{ width: "100px", height: "auto", display: "block" }} unoptimized />
</Link>
<Link href="/inscription" style={{ fontSize: "15px", fontWeight: "600", padding: "10px 0" }}>Créer un compte</Link>
</header>
<main style={{ flex: "1", padding: "28px 16px 40px" }}>
{!!v.notForgot && (<div className={"m-in"} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>Bon retour parmi nous</h1>
<p style={{ margin: "0 0 8px", color: "#55555a" }}>Vos chantiers du jour vous attendent.</p>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Email
<input type={"email"} autoComplete={"email"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
{" "}
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Mot de passe
<input type={"password"} autoComplete={"current-password"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
{" "}
<button type={"button"} onClick={v.toForgot} style={{ alignSelf: "flex-start", border: "0", background: "none", padding: "6px 0", cursor: "pointer", fontSize: "15px", textDecoration: "underline" }}>Mot de passe oublié ?</button>
{" "}
<Link href="/espace/pro/accueil" className={"m-press"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer", marginTop: "8px" }}>Se connecter</Link>
</div>)}
{!!v.forgot && (<div className={"m-in"} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h1 style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>Mot de passe oublié</h1>
<p style={{ margin: "0 0 8px", color: "#55555a" }}>Indiquez votre email, nous vous envoyons un lien pour en choisir un nouveau.</p>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
Email
<input type={"email"} autoComplete={"email"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
</label>
{" "}
<button className={"m-press"} type={"button"} onClick={v.reset} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Envoyer le lien</button>
{!!v.sent && (<p role={"status"} style={{ margin: "0", fontWeight: "600" }}>Lien envoyé. Vérifiez votre boîte mail.</p>)}
<button type={"button"} onClick={v.back} style={{ alignSelf: "flex-start", border: "0", background: "none", padding: "6px 0", cursor: "pointer", fontWeight: "600" }}>‹ Retour à la connexion</button>
</div>)}
</main>
<p style={{ padding: "0 16px 28px", textAlign: "center", fontSize: "14px", color: "#55555a" }}>
{"Besoin d'aide ? "}
<a href="mailto:amont.pro38@gmail.com">amont.pro38@gmail.com</a>
</p>
</div>
</div>
</div>
    </>
  );
}
