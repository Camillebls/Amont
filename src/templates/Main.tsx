/* Généré par scripts/compile-maquette.mjs à partir de maquette/Main.dc.html. Ne pas modifier à la main : relancer `npm run compile`. */
import Link from "next/link";
import Image from "next/image";
import symbole from "@/assets/symbole-aligne.png";
import motAmont from "@/assets/mot-amont.png";
import logoNoir from "@/assets/logo-noir.png";
import type { Vals } from "@/lib/dc";

const CSS = "\nhtml{scroll-behavior:smooth}\nbody{margin:0}\na{color:#1d1d1f}a:hover{color:#515154}\n@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.anim,.anim *{transition:none!important}}\n@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}\n@keyframes pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}\n@keyframes ring{from{transform:scale(.6);opacity:.55}to{transform:scale(2.8);opacity:0}}\n@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}\n.in{animation:up .9s cubic-bezier(.22,1,.36,1) both}\n.pin{transform-box:fill-box;transform-origin:center;animation:pop .6s cubic-bezier(.22,1,.36,1) both}\n.ring{transform-box:fill-box;transform-origin:center;animation:ring 2.6s ease-out 1.6s infinite both}\n.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#1d1d1f;margin-right:6px;vertical-align:1px;animation:blink 2s ease-in-out infinite}\n.btn{transition:transform .25s ease,box-shadow .25s ease}.btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.14)}\n@supports (animation-timeline: view()){.rv{animation:up linear both;animation-timeline:view();animation-range:entry 5% entry 45%}}\n@media (prefers-reduced-motion: reduce){.in,.pin,.ring,.dot,.rv{animation:none!important}.btn:hover{transform:none}}\n/* mobile */\n@media (max-width: 820px){\n.app{flex-direction:column;padding-bottom:76px}\n.side{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;z-index:40;height:auto!important;flex:none!important;flex-direction:row!important;align-items:stretch;gap:0!important;padding:4px 6px!important;border-right:0!important;border-top:1px solid #e8e8ed;overflow-x:auto;background:#ffffff!important;box-shadow:0 -4px 16px rgba(0,0,0,.05)}\n.side-logo,.acct{display:none!important}\n.side nav{flex-direction:row!important;gap:0!important;padding:0!important;border:0!important;flex:none}\n.side nav a{flex-direction:column;justify-content:center;gap:3px!important;min-width:64px;min-height:56px!important;padding:6px 4px!important;font-size:11px!important;box-shadow:none!important;background:none!important;border-radius:8px}\n.side nav a span[style*=\"margin-left: auto\"]{display:none!important}\n.side nav a[aria-current]{color:#1d1d1f!important;font-weight:700!important}\n.mainwrap{flex-direction:column}\n.content{padding:24px 16px 32px!important}\n.content h1{font-size:30px!important}\n.rail{flex:none!important;border-left:0!important;border-top:1px solid #e8e8ed;padding:24px 16px!important;background:#fbfbfd!important}\n.split{flex-direction:column-reverse;min-height:0!important}\n.split-list{flex:1 1 auto!important;border-right:0!important}\n.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.tabs{display:flex;overflow-x:auto;white-space:nowrap;scrollbar-width:none}\n.row > span[style*=\"text-align: right\"]{display:none}\n.row > a.btn{padding:6px 10px!important;font-size:13px!important}\n.side,.topnav{scrollbar-width:none}\n.topnav a{white-space:nowrap}\n.sp-main{order:-1}\n.sp-aside{flex:1 1 100%!important;padding:24px 20px!important;gap:20px!important}\n.sp-main{padding:20px 20px 48px!important}\n.sp-main h1{font-size:28px!important}\n.topnav{flex-wrap:nowrap!important;overflow-x:auto;width:100%;gap:20px!important;padding-bottom:4px}\n[style*=\"padding: 140px\"]{padding-top:72px!important;padding-bottom:72px!important}\n[style*=\"padding: 120px\"]{padding-top:64px!important;padding-bottom:64px!important}\n[style*=\"padding: 104px\"]{padding-top:56px!important}\n[style*=\"padding: 96px 24px\"]{padding-top:56px!important;padding-bottom:56px!important}\n[style*=\"padding: 32px 36px 40px\"]{padding:20px 16px 28px!important}\n[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 26px\"],[style*=\"padding: 32px; display: flex; flex-direction: column; gap: 28px\"]{padding:20px!important}\n}\n/* phone */\n.m-only{display:none}\n@media (max-width: 820px){.d-only{display:none!important}.m-only{display:block}}\n.m-root{min-height:100vh;background:#ffffff;color:#1d1d1f;font-family:var(--font-inter),sans-serif;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%}\n.m-root *{box-sizing:border-box}\n.m-root button,.m-root input,.m-root select,.m-root textarea{font:inherit;color:inherit}\n.m-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}\n.m-scroll::-webkit-scrollbar{display:none}\n.m-press{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}\n.m-press:active{transform:scale(.98);opacity:.75}\n.m-in{animation:m-up .28s cubic-bezier(.22,1,.36,1) both}\n@keyframes m-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}\n.m-root details summary{list-style:none}.m-root details summary::-webkit-details-marker{display:none}\n.m-root details[open] .m-chev{transform:rotate(90deg)}\n.m-chev{transition:transform .2s ease}\n.m-plus{transition:transform .2s ease}.m-root details[open] .m-plus{transform:rotate(45deg)}\n@media (prefers-reduced-motion: reduce){.m-in{animation:none}.m-press,.m-chev{transition:none}}\n";

export default function Main({ v }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
<div>
<div className={"d-only"}>
<div style={{ background: "#ffffff", color: "#1d1d1f", fontFamily: "var(--font-inter), sans-serif", fontSize: "17px", lineHeight: "1.55" }}>
<div id={"haut"} ref={v.topMark} aria-hidden={"true"} style={{ height: "1px", marginBottom: "-1px" }} />
<header className={"anim"} style={{ position: "sticky", top: "0", zIndex: "10", background: "#ffffff", borderBottom: "1px solid #e8e8ed", boxShadow: `${v.barShadow}`, transition: "box-shadow 0.5s ease" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
<a href="#haut" aria-label={"Amont, retour en haut de l'accueil"} style={{ display: "flex", alignItems: "center", minWidth: "144px", height: "44px" }}>
<Image src={symbole} className={"anim"} alt={""} style={{ height: "20px", width: "auto", display: "block", transformOrigin: "left center", transform: `${v.symbolMove}`, transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }} unoptimized />
{" "}
<Image src={motAmont} className={"anim"} alt={""} style={{ height: "20px", width: "auto", display: "block", opacity: `${v.wordOpacity}`, transform: `${v.wordMove}`, transition: "opacity 0.4s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }} unoptimized />
</a>
<nav className={"topnav"} style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", fontSize: "14px" }}>
<a href="#haut" aria-current={"page"} style={{ textDecoration: "none", padding: "12px 0", fontWeight: "600" }}>Accueil</a>
{" "}
<a href="#comment" style={{ textDecoration: "none", padding: "12px 0" }}>Comment ça marche</a>
{" "}
<Link href="/exemple-de-fiche" style={{ textDecoration: "none", padding: "12px 0" }}>Exemple de fiche</Link>
{" "}
<a href="#tarif" style={{ textDecoration: "none", padding: "12px 0" }}>Tarif</a>
{" "}
<Link href="/connexion" style={{ textDecoration: "none", padding: "12px 0" }}>Connexion</Link>
{" "}
<a href="#essai" className={"btn"} style={{ textDecoration: "none", background: "#1d1d1f", color: "#ffffff", padding: "11px 18px", borderRadius: "6px", fontWeight: "500" }}>Recevoir un exemple</a>
</nav>
</div>
</header>
<section id={"essai"} style={{ maxWidth: "920px", margin: "0 auto", padding: "104px 24px 72px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
<h1 className={"in"} style={{ animationDelay: ".05s", margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5.4vw, 68px)", lineHeight: "1.06", letterSpacing: "-0.035em" }}>Trouvez vos prochains chantiers avant vos concurrents.</h1>
<p className={"in"} style={{ animationDelay: ".18s", margin: "0", maxWidth: "640px", fontSize: "21px", lineHeight: "1.5", color: "#55555a" }}>Un particulier prépare une piscine, une extension ou une maison près de chez vous ? Amont vous prévient par email.</p>
<div className={"in"} style={{ animationDelay: ".3s", display: "flex", flexWrap: "wrap", gap: "8px", width: "100%", maxWidth: "620px", marginTop: "12px", textAlign: "left" }}>
<input type={"text"} aria-label={"Votre commune"} placeholder={"Votre commune"} style={{ flex: "1 1 160px", minWidth: "0", height: "54px", boxSizing: "border-box", padding: "0 16px", border: "1px solid #86868b", borderRadius: "6px", font: "inherit" }} />
{" "}
<input type={"email"} aria-label={"Votre email"} placeholder={"Votre email"} style={{ flex: "1 1 200px", minWidth: "0", height: "54px", boxSizing: "border-box", padding: "0 16px", border: "1px solid #86868b", borderRadius: "6px", font: "inherit" }} />
{" "}
<button className={"btn"} type={"button"} onClick={v.send} style={{ flex: "1 0 auto", height: "54px", padding: "0 24px", background: "#1d1d1f", color: "#ffffff", border: "0", borderRadius: "6px", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Recevoir un exemple</button>
</div>
{!!v.sent && (<p role={"status"} style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>C'est envoyé. Votre exemple arrive dans votre boîte mail.</p>)}
<p className={"in"} style={{ animationDelay: ".4s", margin: "0", fontSize: "15px", color: "#55555a" }}>
{"Exemple gratuit. Ensuite à partir de "}
<strong style={{ color: "#1d1d1f" }}>24,99 € par mois</strong>
.
</p>
</section>
<section id={"produit"} aria-label={"Aperçu du produit"} style={{ scrollMarginTop: "80px", maxWidth: "1120px", margin: "0 auto", padding: "0 24px 140px" }}>
<div className={"in"} style={{ animationDelay: ".5s", border: "1px solid #d9d9de", borderRadius: "14px", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.12)", background: "#ffffff" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "16px 22px", borderBottom: "1px solid #e8e8ed", fontSize: "14px" }}>
<span style={{ fontWeight: "600" }}>Mes chantiers</span>
<span style={{ color: "#66666b" }}>Piscine, extension, maison neuve</span>
</div>
<div style={{ display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", borderRight: "1px solid #e8e8ed" }}>
<div className={"in"} style={{ animationDelay: "0.8s", padding: "20px 22px", background: "#f5f5f7", borderLeft: "3px solid #1d1d1f" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Piscine</span>
<span style={{ fontSize: "13px", fontWeight: "600" }}>
<span className={"dot"} />
Nouveau
</span>
</div>
<div style={{ fontSize: "15px", color: "#55555a" }}>Rue des Tilleuls, Grenoble</div>
</div>
<div className={"in"} style={{ animationDelay: "0.9s", padding: "20px 22px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Extension</span>
<span style={{ fontSize: "13px", color: "#55555a" }}>Hier</span>
</div>
<div style={{ fontSize: "15px", color: "#55555a" }}>Chemin des Vignes, Grenoble</div>
</div>
<div className={"in"} style={{ animationDelay: "1.0s", padding: "20px 22px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Maison neuve</span>
<span style={{ fontSize: "13px", color: "#55555a" }}>Cette semaine</span>
</div>
<div style={{ fontSize: "15px", color: "#55555a" }}>Impasse des Lilas, Grenoble</div>
</div>
<div className={"in"} style={{ animationDelay: "1.1s", padding: "20px 22px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
<span style={{ fontWeight: "600" }}>Piscine</span>
<span style={{ fontSize: "13px", color: "#55555a" }}>Cette semaine</span>
</div>
<div style={{ fontSize: "15px", color: "#55555a" }}>Allée des Érables, Grenoble</div>
</div>
</div>
<div style={{ flex: "2 1 420px", minWidth: "0", background: "#f1f0ea", position: "relative" }}>
<svg viewBox={"0 0 800 500"} preserveAspectRatio={"xMidYMid slice"} role={"img"} aria-label={"Carte illustrative des chantiers repérés"} style={{ display: "block", width: "100%", height: "100%", minHeight: "360px" }}>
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
<circle cx={"400"} cy={"262"} r={"220"} fill={"rgba(29,29,31,0.025)"} stroke={"#1d1d1f"} strokeWidth={"1.5"} strokeDasharray={"7 6"} />
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<circle className={"ring"} cx={"350"} cy={"165"} r={"18"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} />
<g transform={"translate(350 190)"}>
<g className={"pin"} style={{ animationDelay: "1.10s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
</g>
<g transform={"translate(590 282)"}>
<g className={"pin"} style={{ animationDelay: "1.25s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#55555a"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
</g>
<g transform={"translate(296 226)"}>
<g className={"pin"} style={{ animationDelay: "1.40s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#a1a1a6"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
</g>
<g transform={"translate(206 378)"}>
<g className={"pin"} style={{ animationDelay: "1.55s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#a1a1a6"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>4</text>
</g>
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
</div>
</div>
</div>
</section>
<section id={"fiche"} aria-label={"Exemple de fiche chantier"} style={{ scrollMarginTop: "80px", maxWidth: "1120px", margin: "0 auto", padding: "0 24px 140px" }}>
<div className={"rv"} style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Une fiche complète pour chaque chantier.</h2>
<p style={{ margin: "0", fontSize: "20px", color: "#55555a" }}>Le projet, l'adresse, l'avancement du dossier et la bonne façon d'aborder le client.</p>
<Link href="/exemple-de-fiche" className={"btn"} style={{ alignSelf: "flex-start", textDecoration: "none", background: "#1d1d1f", color: "#ffffff", padding: "16px 24px", borderRadius: "6px", fontWeight: "600" }}>Voir un exemple de fiche</Link>
</div>
<Link href="/exemple-de-fiche" aria-label={"Ouvrir l'exemple de fiche"} style={{ flex: "1 1 440px", minWidth: "0", display: "block", textDecoration: "none", color: "inherit", border: "1px solid #d9d9de", borderRadius: "14px", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.12)", background: "#ffffff" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "14px 20px", borderBottom: "1px solid #e8e8ed", fontSize: "14px" }}>
<span style={{ fontWeight: "600" }}>Fiche chantier n° 1</span>
<span style={{ color: "#66666b" }}>Reçue ce matin</span>
</div>
<div style={{ padding: "24px 20px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: "#1d1d1f", color: "#ffffff" }}>Nouveau</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>Déposé hier</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>À 6 km de vous</span>
</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "28px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Piscine enterrée de 32 m²</div>
<div style={{ color: "#55555a" }}>12 rue des Tilleuls, 38240 Meylan</div>
</div>
<div style={{ display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 140px", padding: "16px 18px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Surface</div>
<div style={{ fontWeight: "600" }}>32 m²</div>
</div>
<div style={{ flex: "1 1 140px", padding: "16px 18px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Demandeur</div>
<div style={{ fontWeight: "600" }}>Particulier</div>
</div>
<div style={{ flex: "1 1 140px", padding: "16px 18px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Architecte</div>
<div style={{ fontWeight: "600" }}>Aucun</div>
</div>
<div style={{ flex: "1 1 140px", padding: "16px 18px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "13px", color: "#55555a" }}>Décision attendue</div>
<div style={{ fontWeight: "600" }}>vers mars</div>
</div>
</div>
<div style={{ padding: "14px 20px", borderTop: "1px solid #e8e8ed", background: "#fbfbfd", fontSize: "15px", fontWeight: "600" }}>Voir la fiche complète ›</div>
</Link>
</div>
</section>
<section id={"comment"} style={{ background: "#f5f5f7", scrollMarginTop: "80px" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "120px 24px", display: "flex", flexDirection: "column" }}>
<h2 className={"rv"} style={{ margin: "0 0 56px", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1" }}>Comment ça marche</h2>
<div className={"rv"} style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", padding: "44px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ flex: "0 0 56px", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "40px", lineHeight: "1" }}>1</div>
<h3 style={{ flex: "1 1 240px", margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "28px", lineHeight: "1.2" }}>Un projet est déclaré</h3>
<p style={{ flex: "2 1 360px", margin: "0", fontSize: "19px", color: "#55555a" }}>Pour une piscine, une extension ou une maison, un particulier doit souvent déposer une demande en mairie. Cette information est publique.</p>
</div>
<div className={"rv"} style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", padding: "44px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ flex: "0 0 56px", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "40px", lineHeight: "1" }}>2</div>
<h3 style={{ flex: "1 1 240px", margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "28px", lineHeight: "1.2" }}>Vous êtes prévenu</h3>
<p style={{ flex: "2 1 360px", margin: "0", fontSize: "19px", color: "#55555a" }}>Nous repérons les projets dans vos communes, nous gardons ceux qui concernent votre métier et nous vous les envoyons par email.</p>
</div>
<div className={"rv"} style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", padding: "44px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ flex: "0 0 56px", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "40px", lineHeight: "1" }}>3</div>
<h3 style={{ flex: "1 1 240px", margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "28px", lineHeight: "1.2" }}>Vous proposez vos services</h3>
<p style={{ flex: "2 1 360px", margin: "0", fontSize: "19px", color: "#55555a" }}>Vous envoyez un courrier au propriétaire. Vous arrivez pendant qu'il prépare ses travaux, souvent avant les autres artisans.</p>
</div>
<Link href="/comment-ca-marche" style={{ alignSelf: "flex-start", marginTop: "24px", fontWeight: "600", padding: "12px 0" }}>Voir le détail et les questions fréquentes</Link>
</div>
</section>
<section id={"tarif"} style={{ scrollMarginTop: "80px", maxWidth: "1120px", margin: "0 auto", padding: "140px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "56px", textAlign: "center" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Trois formules.</h2>
<div style={{ width: "100%", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "stretch" }}>
<div className={"rv"} style={{ flex: "1 1 280px", border: "1px solid #d9d9de", borderRadius: "14px", padding: "36px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontWeight: "600" }}>Essentiel</div>
<div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "52px", lineHeight: "1.1", letterSpacing: "-0.04em" }}>24,99 €</div>
<div style={{ color: "#55555a" }}>par mois</div>
</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #e8e8ed", flex: "1", textAlign: "left", fontSize: "16px" }}>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>1 métier</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Tous les permis de votre métier</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Rayon de 20 km</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Fiche chantier complète</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Carte des chantiers</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Historique de 3 mois</li>
</ul>
<Link href="/inscription?formule=essentiel" className={"btn"} style={{ textDecoration: "none", background: "#f5f5f7", color: "#1d1d1f", padding: "14px", borderRadius: "6px", fontWeight: "600" }}>Choisir Essentiel</Link>
</div>
<div className={"rv"} style={{ flex: "1 1 280px", border: "2px solid #1d1d1f", borderRadius: "14px", boxShadow: "0 30px 80px rgba(0,0,0,0.12)", padding: "35px 27px", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontWeight: "600" }}>Pro</div>
<div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "52px", lineHeight: "1.1", letterSpacing: "-0.04em" }}>49,99 €</div>
<div style={{ color: "#55555a" }}>par mois</div>
</div>
<div style={{ textAlign: "left", fontSize: "14px", fontWeight: "600", color: "#55555a", marginBottom: "-8px" }}>Tout Essentiel, plus :</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #e8e8ed", flex: "1", textAlign: "left", fontSize: "16px" }}>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Jusqu'à 3 métiers</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Rayon de 50 km</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Filtres par type et taille</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Suivi : à contacter, contacté, devis</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Courrier pré rempli à imprimer</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Export Excel</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Historique d'un an</li>
</ul>
<Link href="/inscription?formule=pro" className={"btn"} style={{ textDecoration: "none", background: "#1d1d1f", color: "#ffffff", padding: "14px", borderRadius: "6px", fontWeight: "600" }}>Choisir Pro</Link>
</div>
<div className={"rv"} style={{ flex: "1 1 280px", border: "1px solid #d9d9de", borderRadius: "14px", padding: "36px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontWeight: "600" }}>Entreprise</div>
<div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "52px", lineHeight: "1.1", letterSpacing: "-0.04em" }}>189,99 €</div>
<div style={{ color: "#55555a" }}>par mois</div>
</div>
<div style={{ textAlign: "left", fontSize: "14px", fontWeight: "600", color: "#55555a", marginBottom: "-8px" }}>Tout Pro, plus :</div>
<ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #e8e8ed", flex: "1", textAlign: "left", fontSize: "16px" }}>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Tous les métiers</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Toute la France</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>5 utilisateurs</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Chantiers répartis entre commerciaux</li>
<li style={{ padding: "12px 0", borderBottom: "1px solid #e8e8ed" }}>Historique complet</li>
</ul>
<Link href="/inscription?formule=entreprise" className={"btn"} style={{ textDecoration: "none", background: "#f5f5f7", color: "#1d1d1f", padding: "14px", borderRadius: "6px", fontWeight: "600" }}>Choisir Entreprise</Link>
</div>
</div>
<p style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Sans engagement · résiliable dès le mois prochain</p>
<p style={{ margin: "0", fontSize: "14px", color: "#66666b" }}>Toutes les formules incluent l'alerte au dépôt, là où les mairies publient leurs avis.</p>
<div style={{ width: "100%", maxWidth: "640px", textAlign: "left", borderBottom: "1px solid #e8e8ed" }}>
<details style={{ borderTop: "1px solid #e8e8ed", padding: "18px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "28px" }}>Puis-je arrêter quand je veux ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Oui. Sans engagement, vous résiliez en deux clics depuis votre compte. L'abonnement s'arrête à la fin du mois en cours.</p>
</details>
<details style={{ borderTop: "1px solid #e8e8ed", padding: "18px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "28px" }}>Puis-je changer de formule ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Oui, à tout moment, depuis votre compte. Le nouveau prix s'applique le mois suivant.</p>
</details>
<details style={{ borderTop: "1px solid #e8e8ed", padding: "18px 0" }}>
<summary style={{ cursor: "pointer", fontWeight: "600", minHeight: "28px" }}>L'exemple est-il vraiment gratuit ?</summary>
<p style={{ margin: "8px 0 0", color: "#55555a" }}>Oui. Vous recevez un exemple de votre zone, sans carte bancaire et sans engagement.</p>
</details>
</div>
</section>
<section style={{ borderTop: "1px solid #e8e8ed", textAlign: "center" }}>
<div className={"rv"} style={{ maxWidth: "640px", margin: "0 auto", padding: "96px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", letterSpacing: "-0.03em", fontSize: "36px", lineHeight: "1.15" }}>Fait à Grenoble.</h2>
<p style={{ margin: "0", color: "#55555a" }}>Nous sommes deux étudiants. Quand vous appelez, c'est nous qui répondons.</p>
<p style={{ margin: "0", fontWeight: "600" }}>Camille Blase et Enki Boyault</p>
</div>
</section>
<section style={{ background: "#1d1d1f", color: "#ffffff", textAlign: "center" }}>
<div className={"rv"} style={{ maxWidth: "880px", margin: "0 auto", padding: "120px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Voyez ce qui se prépare chez vous.</h2>
<a href="#essai" className={"btn"} style={{ textDecoration: "none", background: "#ffffff", color: "#1d1d1f", padding: "16px 28px", borderRadius: "6px", fontWeight: "600" }}>Recevoir un exemple</a>
</div>
</section>
<footer>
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
</div>
</div>
<div className={"m-only"}>
<div className={"m-root"}>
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
<section id={"m-haut"} style={{ padding: "60px 20px 8px", textAlign: "center" }}>
<h1 className={"in"} style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.045em", fontWeight: "700", fontSize: "42px", lineHeight: "1.04" }}>Trouvez vos prochains chantiers avant vos concurrents.</h1>
<p className={"in"} style={{ animationDelay: ".12s", margin: "18px auto 0", maxWidth: "340px", fontSize: "18px", lineHeight: "1.45", color: "#55555a" }}>Un particulier prépare une piscine, une extension ou une maison près de chez vous ? Amont vous prévient par email.</p>
<div id={"m-essai"} className={"in"} style={{ animationDelay: ".24s", marginTop: "28px", textAlign: "left" }}>
{!!v.m_notSent && (<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
<label htmlFor={"m-commune"} style={{ position: "absolute", left: "-9999px" }}>Votre commune</label>
<input id={"m-commune"} type={"text"} placeholder={"Votre commune"} autoComplete={"address-level2"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
{" "}
<label htmlFor={"m-email"} style={{ position: "absolute", left: "-9999px" }}>Votre email</label>
<input id={"m-email"} type={"email"} placeholder={"Votre email"} autoComplete={"email"} style={{ display: "block", width: "100%", height: "52px", padding: "0 14px", border: "1px solid #86868b", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
{" "}
<button className={"m-press btn"} type={"button"} onClick={v.send} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Recevoir un exemple</button>
</div>)}
{!!v.sent && (<div className={"m-in"} role={"status"} style={{ padding: "18px", borderRadius: "14px", background: "#f5f5f7", fontWeight: "600", textAlign: "center" }}>C'est envoyé. Votre exemple arrive dans votre boîte mail.</div>)}
</div>
<p className={"in"} style={{ animationDelay: ".32s", margin: "14px 0 0", fontSize: "14px", color: "#55555a" }}>
{"Exemple gratuit. Ensuite à partir de "}
<strong style={{ color: "#1d1d1f", whiteSpace: "nowrap" }}>24,99 € par mois</strong>
.
</p>
</section>
<section style={{ padding: "44px 20px 0" }}>
<div className={"in"} style={{ animationDelay: ".45s", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.04)" }}>
<div style={{ display: "flex", justifyContent: "space-between", padding: "13px 16px", fontSize: "13px" }}>
<span style={{ fontWeight: "600" }}>Mes chantiers</span>
<span style={{ color: "#55555a" }}>Ce matin, 7 h</span>
</div>
<div style={{ borderTop: "1px solid #e8e8ed" }}>
<svg viewBox={"130 60 560 380"} role={"img"} aria-label={"Carte des chantiers, illustrative"} style={{ display: "block", width: "100%", height: "auto" }}>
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
<circle cx={"400"} cy={"262"} r={"180"} fill={"rgba(29,29,31,0.025)"} stroke={"#1d1d1f"} strokeWidth={"1.5"} strokeDasharray={"7 6"} />
<g transform={"translate(400 262)"}>
<rect x={"-10"} y={"-10"} width={"20"} height={"20"} rx={"4"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"3"} />
<text x={"16"} y={"5"} fontSize={"13"} fontWeight={"700"} fill={"#1d1d1f"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>Vous</text>
</g>
<circle className={"ring"} cx={"350"} cy={"165"} r={"18"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} />
<g transform={"translate(350 190)"}>
<g className={"pin"} style={{ animationDelay: "1.10s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#1d1d1f"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>1</text>
</g>
</g>
<g transform={"translate(590 282)"}>
<g className={"pin"} style={{ animationDelay: "1.25s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#55555a"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>2</text>
</g>
</g>
<g transform={"translate(296 226)"}>
<g className={"pin"} style={{ animationDelay: "1.40s" }}>
<path d={"M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z"} fill={"#a1a1a6"} stroke={"#ffffff"} strokeWidth={"2.5"} />
<text x={"0"} y={"-21"} textAnchor={"middle"} fontSize={"12"} fontWeight={"700"} fill={"#ffffff"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>3</text>
</g>
</g>
</svg>
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", padding: "14px 16px", borderTop: "1px solid #e8e8ed", background: "#fafafa", boxShadow: "inset 3px 0 0 #1d1d1f" }}>
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Piscine</span>
<span style={{ display: "block", fontSize: "13px", color: "#55555a" }}>Rue des Tilleuls, Grenoble</span>
</span>
<span style={{ fontSize: "12px", color: "#1d1d1f", whiteSpace: "nowrap", paddingTop: "2px" }}>
<span className={"dot"} />
Nouveau
</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", padding: "14px 16px", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Extension</span>
<span style={{ display: "block", fontSize: "13px", color: "#55555a" }}>Chemin des Vignes, Grenoble</span>
</span>
<span style={{ fontSize: "12px", color: "#55555a", whiteSpace: "nowrap", paddingTop: "2px" }}>Hier</span>
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", padding: "14px 16px", borderTop: "1px solid #e8e8ed" }}>
<span>
<span style={{ display: "block", fontWeight: "600", fontSize: "15px" }}>Maison neuve</span>
<span style={{ display: "block", fontSize: "13px", color: "#55555a" }}>Impasse des Lilas, Grenoble</span>
</span>
<span style={{ fontSize: "12px", color: "#55555a", whiteSpace: "nowrap", paddingTop: "2px" }}>Cette semaine</span>
</div>
</div>
</section>
<section id={"m-fiche"} style={{ padding: "88px 20px 0" }}>
<div className={"rv"}>
<h2 style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.035em", fontWeight: "700", fontSize: "32px", lineHeight: "1.08" }}>Une fiche complète pour chaque chantier.</h2>
<p style={{ margin: "14px 0 0", fontSize: "17px", color: "#55555a" }}>Le projet, l'adresse, l'avancement du dossier et la bonne façon d'aborder le client.</p>
</div>
<Link href="/exemple-de-fiche" className={"rv"} aria-label={"Ouvrir l'exemple de fiche"} style={{ display: "block", marginTop: "28px", textDecoration: "none", color: "#1d1d1f", background: "#ffffff", border: "1px solid #e8e8ed", borderRadius: "16px", overflow: "hidden", boxShadow: "0 24px 50px rgba(0,0,0,0.09)" }}>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", fontSize: "13px", borderBottom: "1px solid #e8e8ed" }}>
<span style={{ fontWeight: "600" }}>Fiche chantier n° 1</span>
<span style={{ color: "#55555a" }}>Reçue ce matin</span>
</div>
<div style={{ padding: "16px 16px 18px" }}>
<div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", background: "#1d1d1f", color: "#ffffff" }}>Nouveau</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>Déposé hier</span>
<span style={{ fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", border: "1px solid #d9d9de" }}>À 6 km de vous</span>
</div>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "22px", marginTop: "12px" }}>Piscine enterrée de 32 m²</div>
<div style={{ color: "#55555a", fontSize: "15px", marginTop: "2px" }}>12 rue des Tilleuls, 38240 Meylan</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
<div style={{ padding: "12px 16px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "12px", color: "#55555a" }}>Surface</div>
<div style={{ fontWeight: "600", fontSize: "15px" }}>32 m²</div>
</div>
<div style={{ padding: "12px 16px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "12px", color: "#55555a" }}>Demandeur</div>
<div style={{ fontWeight: "600", fontSize: "15px" }}>Particulier</div>
</div>
<div style={{ padding: "12px 16px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "12px", color: "#55555a" }}>Architecte</div>
<div style={{ fontWeight: "600", fontSize: "15px" }}>Aucun</div>
</div>
<div style={{ padding: "12px 16px", borderTop: "1px solid #e8e8ed" }}>
<div style={{ fontSize: "12px", color: "#55555a" }}>Décision attendue</div>
<div style={{ fontWeight: "600", fontSize: "15px" }}>vers mars</div>
</div>
</div>
<div style={{ padding: "13px 16px", borderTop: "1px solid #e8e8ed", fontSize: "14px", fontWeight: "600" }}>Voir la fiche complète ›</div>
</Link>
{" "}
<Link href="/exemple-de-fiche" className={"m-press btn rv"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer", marginTop: "18px" }}>Voir un exemple de fiche</Link>
</section>
<section style={{ marginTop: "88px", padding: "64px 20px 56px", background: "#f5f5f7" }}>
<h2 className={"rv"} style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.035em", fontWeight: "700", fontSize: "32px", lineHeight: "1.08", marginBottom: "18px" }}>Comment ça marche</h2>
<div className={"rv"} style={{ padding: "26px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1" }}>1</div>
<h3 style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.02em", fontWeight: "700", fontSize: "21px", marginTop: "14px" }}>Un projet est déclaré</h3>
<p style={{ margin: "8px 0 0", color: "#55555a", fontSize: "16px" }}>Pour une piscine, une extension ou une maison, un particulier doit souvent déposer une demande en mairie. Cette information est publique.</p>
</div>
<div className={"rv"} style={{ padding: "26px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1" }}>2</div>
<h3 style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.02em", fontWeight: "700", fontSize: "21px", marginTop: "14px" }}>Vous êtes prévenu</h3>
<p style={{ margin: "8px 0 0", color: "#55555a", fontSize: "16px" }}>Nous repérons les projets dans vos communes, nous gardons ceux qui concernent votre métier et nous vous les envoyons par email.</p>
</div>
<div className={"rv"} style={{ padding: "26px 0", borderTop: "1px solid #d9d9de" }}>
<div style={{ fontFamily: "var(--font-inter-tight), sans-serif", letterSpacing: "-0.03em", margin: "0", fontWeight: "700", fontSize: "30px", lineHeight: "1" }}>3</div>
<h3 style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.02em", fontWeight: "700", fontSize: "21px", marginTop: "14px" }}>Vous proposez vos services</h3>
<p style={{ margin: "8px 0 0", color: "#55555a", fontSize: "16px" }}>Vous envoyez un courrier au propriétaire. Vous arrivez pendant qu'il prépare ses travaux, souvent avant les autres artisans.</p>
</div>
<Link href="/comment-ca-marche" style={{ display: "inline-block", marginTop: "18px", fontWeight: "600", textUnderlineOffset: "3px" }}>Voir le détail et les questions fréquentes</Link>
</section>
<section id={"m-tarif"} style={{ padding: "72px 20px 0" }}>
<h2 className={"rv"} style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.035em", fontWeight: "700", fontSize: "32px", lineHeight: "1.08", textAlign: "center" }}>Trois formules.</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "32px" }}>
<div className={"rv"} style={{ background: "#ffffff", borderRadius: "18px", padding: "28px 22px 22px", border: "1px solid #d9d9de", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
<div style={{ textAlign: "center", fontWeight: "600", fontSize: "16px" }}>Essentiel</div>
<div style={{ textAlign: "center", marginTop: "10px", fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.04em", fontWeight: "700", fontSize: "46px", lineHeight: "1" }}>24,99 €</div>
<div style={{ textAlign: "center", marginTop: "6px", fontSize: "14px", color: "#55555a" }}>par mois</div>
<ul style={{ listStyle: "none", margin: "22px 0 22px", padding: "0" }}>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>1 métier</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Tous les permis de votre métier</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Rayon de 20 km</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Fiche chantier complète</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Carte des chantiers</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Historique de 3 mois</li>
</ul>
<Link href="/inscription?formule=essentiel" className={"m-press btn"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#f5f5f7", color: "#1d1d1f", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Choisir Essentiel</Link>
</div>
<div className={"rv"} style={{ background: "#ffffff", borderRadius: "18px", padding: "28px 22px 22px", border: "2px solid #1d1d1f", boxShadow: "0 24px 50px rgba(0,0,0,0.10)" }}>
<div style={{ textAlign: "center", fontWeight: "600", fontSize: "16px" }}>Pro</div>
<div style={{ textAlign: "center", marginTop: "10px", fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.04em", fontWeight: "700", fontSize: "46px", lineHeight: "1" }}>49,99 €</div>
<div style={{ textAlign: "center", marginTop: "6px", fontSize: "14px", color: "#55555a" }}>par mois</div>
<ul style={{ listStyle: "none", margin: "22px 0 22px", padding: "0" }}>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "13px", fontWeight: "600", color: "#55555a" }}>Tout Essentiel, plus :</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Jusqu'à 3 métiers</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Rayon de 50 km</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Filtres par type et taille</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Suivi : à contacter, contacté, devis</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Courrier pré rempli à imprimer</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Export Excel</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Historique d'un an</li>
</ul>
<Link href="/inscription?formule=pro" className={"m-press btn"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#1d1d1f", color: "#ffffff", fontWeight: "600", fontSize: "16px", textDecoration: "none", cursor: "pointer" }}>Choisir Pro</Link>
</div>
<div className={"rv"} style={{ background: "#ffffff", borderRadius: "18px", padding: "28px 22px 22px", border: "1px solid #d9d9de", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
<div style={{ textAlign: "center", fontWeight: "600", fontSize: "16px" }}>Entreprise</div>
<div style={{ textAlign: "center", marginTop: "10px", fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.04em", fontWeight: "700", fontSize: "46px", lineHeight: "1" }}>189,99 €</div>
<div style={{ textAlign: "center", marginTop: "6px", fontSize: "14px", color: "#55555a" }}>par mois</div>
<ul style={{ listStyle: "none", margin: "22px 0 22px", padding: "0" }}>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "13px", fontWeight: "600", color: "#55555a" }}>Tout Pro, plus :</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Tous les métiers</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Toute la France</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>5 utilisateurs</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Chantiers répartis entre commerciaux</li>
<li style={{ padding: "12px 0", borderTop: "1px solid #e8e8ed", fontSize: "15px" }}>Historique complet</li>
</ul>
<Link href="/inscription?formule=entreprise" className={"m-press btn"} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", padding: "0 20px", border: "0", borderRadius: "12px", background: "#f5f5f7", color: "#1d1d1f", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Choisir Entreprise</Link>
</div>
</div>
<p style={{ margin: "28px 0 0", fontWeight: "600", fontSize: "15px", textAlign: "center" }}>Sans engagement · résiliable dès le mois prochain</p>
<p style={{ margin: "10px auto 0", maxWidth: "320px", fontSize: "13px", color: "#55555a", textAlign: "center" }}>Toutes les formules incluent l'alerte au dépôt, là où les mairies publient leurs avis.</p>
<div style={{ marginTop: "36px", borderBottom: "1px solid #e8e8ed" }}>
<details style={{ borderTop: "1px solid #e8e8ed" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", minHeight: "58px", cursor: "pointer", fontWeight: "600", fontSize: "16px" }}>
Puis-je arrêter quand je veux ?
<svg aria-hidden={"true"} className={"m-plus"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M12 5v14M5 12h14"} />
</svg>
</summary>
<p style={{ margin: "0 0 18px", color: "#55555a" }}>Oui. Sans engagement, vous résiliez en deux clics depuis votre compte. L'abonnement s'arrête à la fin du mois en cours.</p>
</details>
<details style={{ borderTop: "1px solid #e8e8ed" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", minHeight: "58px", cursor: "pointer", fontWeight: "600", fontSize: "16px" }}>
Puis-je changer de formule ?
<svg aria-hidden={"true"} className={"m-plus"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M12 5v14M5 12h14"} />
</svg>
</summary>
<p style={{ margin: "0 0 18px", color: "#55555a" }}>Oui, à tout moment, depuis votre compte. Le nouveau prix s'applique le mois suivant.</p>
</details>
<details style={{ borderTop: "1px solid #e8e8ed" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", minHeight: "58px", cursor: "pointer", fontWeight: "600", fontSize: "16px" }}>
L'exemple est-il vraiment gratuit ?
<svg aria-hidden={"true"} className={"m-plus"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#1d1d1f"} strokeWidth={"2"} strokeLinecap={"round"} style={{ flex: "0 0 auto" }}>
<path d={"M12 5v14M5 12h14"} />
</svg>
</summary>
<p style={{ margin: "0 0 18px", color: "#55555a" }}>Oui. Vous recevez un exemple de votre zone, sans carte bancaire et sans engagement.</p>
</details>
</div>
</section>
<section style={{ marginTop: "72px", padding: "64px 20px", borderTop: "1px solid #e8e8ed", textAlign: "center" }}>
<h2 className={"rv"} style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.035em", fontWeight: "700", lineHeight: "1.08", fontSize: "28px" }}>Fait à Grenoble.</h2>
<p style={{ margin: "12px auto 0", maxWidth: "320px", color: "#55555a" }}>Nous sommes deux étudiants. Quand vous appelez, c'est nous qui répondons.</p>
<div style={{ marginTop: "14px", fontWeight: "600" }}>Camille Blase et Enki Boyault</div>
</section>
<section style={{ padding: "72px 20px", background: "#1d1d1f", color: "#ffffff", textAlign: "center" }}>
<h2 className={"rv"} style={{ fontFamily: "var(--font-inter-tight), sans-serif", margin: "0", letterSpacing: "-0.035em", fontWeight: "700", fontSize: "32px", lineHeight: "1.08", color: "#ffffff" }}>Voyez ce qui se prépare chez vous.</h2>
<a href="#m-essai" className={"m-press btn"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 28px", marginTop: "28px", borderRadius: "12px", background: "#ffffff", color: "#1d1d1f", fontWeight: "600", textDecoration: "none" }}>Recevoir un exemple</a>
</section>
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
</div>
    </>
  );
}
