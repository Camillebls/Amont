// Compile chaque page de maquette/*.dc.html en composant React (src/templates/*.tsx).
// Le HTML, les styles en ligne et les textes sont repris tels quels ; la logique est écrite à la main.
// Usage : npm run compile
import fs from "node:fs";
import path from "node:path";
import { parseFragment } from "parse5";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "maquette");
const OUT = path.join(ROOT, "src", "templates");
fs.mkdirSync(OUT, { recursive: true });

const METIERS = JSON.parse(fs.readFileSync(path.join(ROOT, "donnees", "metiers.json"), "utf8")).tous;

const CH = JSON.parse(fs.readFileSync(path.join(ROOT, "donnees", "chantiers.json"), "utf8"));
const norm = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const textOf = (n) => (n.nodeName === "#text" ? n.value : (n.childNodes || []).map(textOf).join(" "));
// Cherche le chantier dont le type, la commune et la surface figurent dans le texte autour d'un lien vers une fiche
function ficheId(a, formule) {
  const list = CH[formule === "essentiel" ? "essentiel" : "pro"];
  let node = a, best = null;
  for (let depth = 0; depth < 4 && node; depth++, node = node.parentNode) {
    const t = norm(textOf(node));
    if (t.length < 8 || t.length > 220) continue;
    let top = 0, id = null;
    for (const c of list) {
      const commune = norm(c.addr.split(",").pop().trim());
      let sc = 0;
      if (t.includes(commune)) sc += 2;
      if (t.includes(norm(c.type.split(" ")[0]))) sc += 1;
      if (t.includes(norm(c.surf))) sc += 2;
      if (sc > top) { top = sc; id = c.id; } else if (sc === top) id = null;
    }
    if (top >= 3 && id) { best = id; break; }
  }
  return best;
}
// Textes de la fiche qui dépendent du chantier affiché (valeurs d'origine = chantier n° 1 de la maquette)
const FICHE_SUBS = {
  "Piscine enterrée de 32 m²": "fTitle",
  "12 rue des Tilleuls, 38240 Meylan": "fAddr",
  "À 6 km de vous": "fDist",
  "Pas encore autorisé": "fState",
  "« Construction d'une piscine enterrée de 32 m² avec local technique enterré et plage en pierre naturelle. »": "fAvis",
  "PC 038 229 26 00012": "fRef",
  "Piscine enterrée et local technique": "fNature",
  "AB 112": "fParc",
  "32 m²": "fSurf",
  "Déposé hier": "fDepose",
  "9 déc.": "fDate",
};
const BLOBS = {
  "95de95c19a534db3d39b6a945981cea3": ["logoNoir", "logo-noir.png"],
  "7738a3fb4a653897308f9708827f8429": ["symbole", "symbole-aligne.png"],
  "33e644a75c0a86a3c4444f431324a2ff": ["motAmont", "mot-amont.png"],
};

const PAGES = { Accueil: "accueil", Chantiers: "chantiers", Fiche: "chantiers/1", Suivi: "suivi", Marche: "marche", Criteres: "criteres", Compte: "compte", Aide: "aide" };
const PUBLIC = { Main: "/", Comment: "/comment-ca-marche", Exemple: "/exemple-de-fiche", V2Inscription: "/inscription", V2Connexion: "/connexion", Retirer: "/retirer-mon-adresse", Legal: "/informations-legales" };

function routeOf(name) {
  if (PUBLIC[name]) return PUBLIC[name];
  const m = name.match(/^V2(Accueil|Chantiers|Fiche|Suivi|Marche|Criteres|Compte|Aide)(Essentiel|Entreprise)?$/);
  if (!m) throw new Error("Page inconnue : " + name);
  const f = m[2] ? m[2].toLowerCase() : "pro";
  return `/espace/${f}/${PAGES[m[1]]}`;
}

const INLINE = new Set(["a", "span", "strong", "b", "em", "i", "button", "img", "code", "small", "label", "input", "svg", "sup", "sub", "br"]);
const VOID = new Set(["br", "hr", "img", "input", "meta", "link", "wbr"]);
const ATTR = { class: "className", for: "htmlFor", tabindex: "tabIndex", autocomplete: "autoComplete", inputmode: "inputMode", maxlength: "maxLength", readonly: "readOnly", colspan: "colSpan", rowspan: "rowSpan", autofocus: "autoFocus", srcset: "srcSet" };
const NUMERIC = new Set(["rows", "cols", "maxLength", "tabIndex", "colSpan", "rowSpan", "size"]);
const BOOL = new Set(["open", "disabled", "checked", "readonly", "hidden", "required", "selected", "multiple"]);

const fonts = (s) => s.replace(/'Inter Tight'|"Inter Tight"|Inter Tight/g, "var(--font-inter-tight)").replace(/\bInter\b/g, "var(--font-inter)");
const IDC = "[A-Za-z_\\u0002][A-Za-z0-9_\\u0002]*";
const EXPR = new RegExp("\\{\\{\\s*(" + IDC + ")\\s*\\}\\}", "g");
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const q = (s) => JSON.stringify(s);

// Expression d'une valeur : "x" -> v.x ; avec marqueurs de boucle (\u0002 = indice) -> v["j" + n + "Sel"]
function ex(name) {
  if (name.includes("\u0002")) {
    const [a, b] = name.split("\u0002");
    return `v[\`${a}\${n}${b}\`]`;
  }
  return `v.${name}`;
}
// Chaîne avec {{ }} et marqueur de libellé (\u0001) -> expression JS
function str(s) {
  const hasExpr = s.includes("{{");
  const hasLabel = s.includes("\u0001");
  if (!hasExpr && !hasLabel) return q(s);
  const body = s
    .replace(/[`\\$]/g, (c) => "\\" + c)
    .replace(EXPR, (_, n) => "${" + ex(n) + "}")
    .replace(/\u0001/g, "${names[n - 1]}");
  return "`" + body + "`";
}
const pureExpr = (s) => {
  const m = s.match(new RegExp("^\\s*\\{\\{\\s*(" + IDC + ")\\s*\\}\\}\\s*$"));
  return m ? m[1] : null;
};

function parseStyle(css) {
  const decls = [];
  let cur = "", depth = 0, quote = "", brace = 0;
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (quote) { cur += c; if (c === quote) quote = ""; continue; }
    if (c === "'" || c === '"') { quote = c; cur += c; continue; }
    if (c === "{" ) brace++;
    if (c === "}") brace--;
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (c === ";" && depth === 0 && brace === 0) { decls.push(cur); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) decls.push(cur);
  const out = [];
  for (const d of decls) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    let prop = d.slice(0, i).trim();
    const val = fonts(d.slice(i + 1).trim());
    if (!prop) continue;
    if (!prop.startsWith("--")) {
      if (prop.startsWith("-ms-")) prop = "ms" + camel(prop.slice(3)).replace(/^./, (c) => c.toUpperCase());
      else if (prop.startsWith("-")) prop = camel(prop.slice(1)).replace(/^./, (c) => c.toUpperCase());
      else prop = camel(prop);
    }
    out.push([prop, val]);
  }
  return out;
}
const styleObj = (pairs) => {
  const m = new Map();
  for (const [k, v] of pairs) { m.delete(k); m.set(k, v); } // même propriété répétée : la dernière gagne, comme en CSS
  pairs = [...m];
  return "{ " + pairs.map(([k, v]) => `${/^[A-Za-z_]\w*$/.test(k) ? k : q(k)}: ${str(v)}`).join(", ") + " }";
};

function attrsToJsx(node, ctx) {
  const tag = node.tagName;
  const attrs = node.attrs;
  const has = (n) => attrs.some((a) => a.name.toLowerCase() === n.toLowerCase());
  const out = [];
  let stylePairs = [];
  for (const a of attrs) {
    let { name, value } = a;
    if (/^on[a-z]+$/i.test(name)) name = "on" + name.slice(2, 3).toUpperCase() + name.slice(3).toLowerCase();
    if (name === "hint-placeholder-val") continue;
    if (name === "style") { stylePairs = stylePairs.concat(parseStyle(value)); continue; }
    if (name === "font-family") { stylePairs.push(["fontFamily", fonts(value)]); continue; }
    if (tag === "img" && name === "src") continue;
    if (name === "href" && tag === "a") continue;
    const isInput = tag === "input" || tag === "textarea" || tag === "select";
    let jn = ATTR[name] ?? (name.startsWith("aria-") || name.startsWith("data-") ? name : name.includes("-") ? camel(name) : name);
    if (isInput && name === "onInput") {
      jn = "onChange";
    }
    if (isInput && name === "value" && !has("onInput") && !has("onChange")) jn = "defaultValue";
    if (isInput && name === "checked" && !has("onInput") && !has("onChange") && !has("onClick")) jn = "defaultChecked";
    if (BOOL.has(name.toLowerCase()) && value === "") { out.push(jn); continue; }
    const pe = pureExpr(value);
    if (/^on[A-Z]/.test(name) && pe) { out.push(`${jn}={${ex(pe)}}`); continue; }
    if (pe) {
      // valeur calculée : booléen, nombre ou chaîne
      out.push(`${jn}={${ex(pe)}}`);
      continue;
    }
    if (NUMERIC.has(jn) && /^\d+$/.test(value)) { out.push(`${jn}={${value}}`); continue; }
    out.push(`${jn}={${str(value)}}`);
  }
  if (stylePairs.length) out.push(`style={${styleObj(stylePairs)}}`);
  return out;
}

const OVERRIDES = { V2Connexion: { V2Accueil: ' onClick={v.login}', V2Accueil_href: "v.loginHref" } };
function linkAttr(node, ctx) {
  const a = node.attrs.find((x) => x.name === "href");
  if (!a) return { jsx: "", isLink: false };
  const href = a.value;
  const pe = pureExpr(href);
  if (pe) return { jsx: `href={${ex(pe)}}` + (pe === "doneHref" ? " onClick={v.finish}" : ""), isLink: true };
  if (/^(mailto:|tel:|https?:|#)/.test(href)) return { jsx: `href=${q(href)}`, isLink: false };
  const m = href.match(/^([A-Za-z0-9_]+)\.dc\.html(#.*)?$/);
  if (!m) throw new Error(`${ctx.file} : lien inattendu ${href}`);
  const ov = OVERRIDES[ctx.file]?.[m[1]];
  if (ov) return { jsx: `href={${OVERRIDES[ctx.file][m[1] + "_href"]}}${ov}`, isLink: true };
  let route = routeOf(m[1]);
  const choix = m[1] === "V2Inscription" && textOf(node).match(/Choisir\s+(Essentiel|Pro|Entreprise)/);
  if (choix) route += "?formule=" + choix[1].toLowerCase();
  if (/^V2Fiche/.test(m[1])) {
    const f = route.split("/")[2];
    const id = /^V2(Accueil|Suivi|Marche)/.test(ctx.file) ? ficheId(node, f) : null;
    if (id) return { jsx: `href=${q(route.replace(/\/1$/, "/" + id))}`, isLink: true };
    return { jsx: `href={v.ficheHref ?? ${q(route + (m[2] || ""))}}`, isLink: true };
  }
  return { jsx: `href=${q(route + (m[2] || ""))}`, isLink: true };
}

function textExpr(raw, ctx) {
  const sub = ctx && ctx.file.startsWith("V2Fiche") ? FICHE_SUBS[raw.trim()] : null;
  if (sub) return `{v.${sub} ?? ${q(raw.trim())}}`;
  const parts = [];
  let last = 0, m;
  const re = new RegExp(EXPR.source, "g");
  while ((m = re.exec(raw))) {
    if (m.index > last) parts.push(raw.slice(last, m.index));
    parts.push({ e: m[1] });
    last = m.index + m[0].length;
  }
  if (last < raw.length) parts.push(raw.slice(last));
  return parts.map((p) => {
    if (typeof p !== "string") return `{${ex(p.e)}}`;
    return textLit(p);
  }).join("");
}
const SPECIAL = new RegExp("[{}<>&\\\\" + String.fromCharCode(160, 0x2028, 0x2029) + "]|^\\s|\\s$");
function textLit(t) {
  if (t.includes("\u0001")) {
    return t.split("\u0001").map((s, i) => (i ? "{names[n - 1]}" : "") + (s ? textLit(s) : "")).join("");
  }
  if (SPECIAL.test(t)) return `{${q(t)}}`;
  return t;
}

const isEl = (n) => n.nodeName && !n.nodeName.startsWith("#");
function genChildren(children, ctx, indent, parentTag) {
  // supprime les commentaires, normalise les espaces
  const kids = children.filter((c) => c.nodeName !== "#comment");
  const res = [];
  let i = 0;
  while (i < kids.length) {
    const c = kids[i];
    if (c.nodeName === "#text") {
      let t = c.value.replace(/[ \t\r\n\f]+/g, " ");
      if (parentTag === "pre") t = c.value;
      if (t.trim() === "" ) {
        const prev = kids[i - 1], next = kids[i + 1];
        const inl = (n) => n && (n.nodeName === "#text" || INLINE.has(n.tagName));
        if (inl(prev) && inl(next) && parentTag !== "svg" && t.length) res.push(`{" "}`);
      } else res.push(textExpr(t, ctx));
      i++;
      continue;
    }
    // suite d'éléments sc-if numérotés (liste des métiers) : on la compresse en boucle
    const run = detectRun(kids, i);
    if (run) { res.push(genRun(run, ctx, indent)); i = run.end; continue; }
    res.push(genNode(c, ctx, indent));
    i++;
  }
  return res;
}

function detectRun(kids, i) {
  const idxOf = (n) => {
    if (!isEl(n) || n.tagName !== "sc-if") return null;
    const v = n.attrs.find((a) => a.name === "value")?.value;
    const pe = v && pureExpr(v);
    const m = pe && pe.match(/^([a-z]+)(\d+)(Sel|Show)$/);
    return m ? { prefix: m[1], n: +m[2], suffix: m[3] } : null;
  };
  const first = idxOf(kids[i]);
  if (!first || first.n !== 1 || first.prefix !== "j") return null;
  const items = [];
  let k = i, expect = 1;
  while (k < kids.length) {
    if (kids[k].nodeName === "#text" && kids[k].value.trim() === "") { k++; continue; }
    const x = idxOf(kids[k]);
    if (!x || x.n !== expect || x.suffix !== first.suffix) break;
    items.push(kids[k]); expect++; k++;
  }
  if (items.length !== METIERS.length) return null;
  return { items, end: k, suffix: first.suffix };
}
function cloneMarked(node, n, label) {
  const rx = new RegExp(`\\{\\{\\s*([a-z]+)${n}([A-Za-z]*)\\s*\\}\\}`, "g");
  const sub = (s) => s.replace(rx, (_, p, x) => `{{ ${p}\u0002${x} }}`).split(label).join("\u0001");
  const cp = (x) => {
    const o = { nodeName: x.nodeName, tagName: x.tagName };
    if (x.attrs) o.attrs = x.attrs.map((a) => ({ name: a.name, value: sub(a.value) }));
    if (typeof x.value === "string") o.value = sub(x.value);
    if (x.childNodes) o.childNodes = x.childNodes.map(cp);
    return o;
  };
  return cp(node);
}
function genRun(run, ctx, indent) {
  const gens = run.items.map((it, k) => genNode(cloneMarked(it, k + 1, METIERS[k]), ctx, indent));
  const proto = gens[0];
  gens.forEach((g, k) => {
    if (g !== proto) throw new Error(`${ctx.file} : la liste des métiers n'est pas régulière (élément ${k + 1})`);
  });
  ctx.usesNames = true;
  ctx.fragment = true;
  return `{METIER_IDS.map((n) => (\n<Fragment key={n}>${proto}</Fragment>\n))}`;
}

function genNode(node, ctx, indent = "") {
  if (node.nodeName === "#text") return textExpr(node.value);
  const tag = node.tagName;
  if (tag === "sc-if") {
    const val = pureExpr(node.attrs.find((a) => a.name === "value").value);
    const kids = genChildren(node.childNodes, ctx, indent + " ", "sc-if");
    const body = kids.length === 1 && kids[0].startsWith("<") ? kids[0] : `<>${kids.join("")}</>`;
    return `{!!${ex(val)} && (${body})}`;
  }
  if (tag === "helmet") return "";
  let name = tag;
  let attrs = attrsToJsx(node, ctx);
  if (tag === "a") {
    const l = linkAttr(node, ctx);
    if (l.jsx) attrs.unshift(l.jsx);
    if (l.isLink) { name = "Link"; ctx.link = true; }
  }
  if (tag === "img") {
    const src = node.attrs.find((a) => a.name === "src").value;
    const m = src.match(/^\/_blob\/([0-9a-f]+)$/);
    if (!m || !BLOBS[m[1]]) throw new Error(`${ctx.file} : image inconnue ${src}`);
    const [id] = BLOBS[m[1]];
    ctx.images.add(m[1]);
    name = "Image";
    ctx.image = true;
    attrs.unshift(`src={${id}}`);
    if (!node.attrs.some((a) => a.name === "alt")) attrs.push('alt=""');
    attrs.push("unoptimized");
  }
  const content = node.tagName === "template" ? node.content.childNodes : node.childNodes;
  const kids = VOID.has(tag) ? [] : genChildren(content || [], ctx, indent + " ", tag);
  const open = `<${name}${attrs.length ? " " + attrs.join(" ") : ""}`;
  if (!kids.length) return `${open} />`;
  const multiline = kids.some((k) => k.startsWith("<") || k.startsWith("{!!") || k.startsWith("{METIER")) ;
  return multiline ? `${open}>\n${kids.join("\n")}\n</${name}>` : `${open}>${kids.join("")}</${name}>`;
}

function compile(file) {
  const name = file.replace(/\.dc\.html$/, "");
  const html = fs.readFileSync(path.join(SRC, file), "utf8");
  const dc = html.match(/<x-dc>([\s\S]*)<\/x-dc>/);
  if (!dc) throw new Error(`${file} : pas de <x-dc>`);
  const hel = dc[1].match(/<helmet>([\s\S]*?)<\/helmet>/);
  const css = hel ? [...hel[1].matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n") : "";
  const body = dc[1].replace(/<helmet>[\s\S]*?<\/helmet>/, "");
  const frag = parseFragment(body);
  const ctx = { file, images: new Set(), link: false, image: false, usesNames: false };
  const kids = genChildren(frag.childNodes, ctx, "  ", "root");
  const imports = [];
  if (ctx.link) imports.push('import Link from "next/link";');
  if (ctx.image) imports.push('import Image from "next/image";');
  for (const id of ctx.images) imports.push(`import ${BLOBS[id][0]} from "@/assets/${BLOBS[id][1]}";`);
  if (ctx.fragment) imports.push('import { Fragment } from "react";');
  if (ctx.usesNames) imports.push('import { METIER_IDS } from "@/lib/dc";');
  const src = `/* Généré par scripts/compile-maquette.mjs à partir de maquette/${file}. Ne pas modifier à la main : relancer \`npm run compile\`. */
${imports.join("\n")}
import type { Vals } from "@/lib/dc";

const CSS = ${q(fonts(css))};

export default function ${name}({ v${ctx.usesNames ? ", names" : ""} }: { v: Vals; names: string[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
${kids.join("\n")}
    </>
  );
}
`;
  fs.writeFileSync(path.join(OUT, name + ".tsx"), src);
  return { name, bytes: src.length };
}

const only = process.argv[2];
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".dc.html") && (!only || f.startsWith(only)));
for (const f of files) {
  const r = compile(f);
  console.log(r.name.padEnd(26), r.bytes);
}
