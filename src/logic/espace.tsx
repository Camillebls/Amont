"use client";
import { COMMERCIAUX, METIERS_TOUS, PLANS, annulerResiliation, resilier, saveCriteres, setStatut, statutSuivi, type Chantier, type Criteres, type Formule, type Statut } from "@/lib/data";
import type { Session } from "@/lib/session/store";
import type { Vals } from "@/lib/dc";
import { DCLogic, type BaseProps } from "./base";

interface EspaceProps extends BaseProps {
  formule: Formule;
  session: Session;
}

/** Pages de l'espace qui n'ont pas de logique propre (accueil, marché, aide). */
export class StaticLogic extends DCLogic<BaseProps, any> {
  deskVals(): Vals {
    return {};
  }
}

// ---------------------------------------------------------------- Chantiers
const LABEL: Record<Statut, string> = { new: "Nouveau", todo: "À contacter", done: "Contacté", quote: "Devis envoyé", won: "Gagné", no: "Perdu" };
const TAG: Record<Statut, [string, string]> = { new: ["#1d1d1f", "#ffffff"], todo: ["#e8e8ed", "#1d1d1f"], done: ["#f5f5f7", "#55555a"], quote: ["#f5f5f7", "#1d1d1f"], won: ["#1d1d1f", "#ffffff"], no: ["#f5f5f7", "#86868b"] };

interface ChantiersProps extends EspaceProps {
  rows: Chantier[];
}

/** Liste, carte et panneau d'un chantier, pour les 3 formules. */
export class ChantiersLogic extends DCLogic<ChantiersProps, any> {
  state: any;
  constructor(props: ChantiersProps) {
    super(props);
    const pro = props.formule !== "essentiel";
    this.state = { sel: 0, open: false, tab: pro ? "all" : "t2", q: "", view: "list", letter: false, f: {}, mine: true, ms: {} };
  }
  statut(c: Chantier): Statut {
    return (this.props.session.statuts[c.id] ?? c.st ?? "new") as Statut;
  }
  deskVals(): Vals {
    const { formule, rows: ROWS } = this.props;
    const PRO = formule !== "essentiel";
    const ENT = formule === "entreprise";
    const ME = "Lucas";
    const s = this.state;
    const v: Vals = {};
    const q = s.q.trim().toLowerCase();
    const stOf = (i: number) => this.statut(ROWS[i]);
    const mineOk = (i: number) => !ENT || !s.mine || ROWS[i].who === ME;
    const inTab = (i: number, t: string) => (!mineOk(i) ? false : PRO ? (t === "all" ? stOf(i) !== "no" : stOf(i) === t) : ROWS[i].age <= Number(t.slice(1)));
    const tabs = PRO ? ["all", "new", "todo", "done", "quote"] : ["t0", "t1", "t2"];
    tabs.forEach((t) => {
      const on = s.tab === t;
      v["tab_" + t] = () => this.setState({ tab: t });
      v["tab_" + t + "P"] = on ? "true" : "false";
      v["tab_" + t + "W"] = on ? "600" : "500";
      v["tab_" + t + "Ink"] = on ? "#1d1d1f" : "#55555a";
      v["tab_" + t + "Line"] = on ? "#1d1d1f" : "transparent";
      v["c_" + t] = ROWS.filter((_, i) => inTab(i, t)).length;
    });
    const anyF = Object.keys(s.f).some((k) => s.f[k]);
    let shown = 0;
    ROWS.forEach((r, i) => {
      const n = i + 1;
      const sel = s.open && s.sel === i;
      const st = stOf(i);
      const big = parseInt(r.surf, 10) >= 100;
      const fm = !anyF || (s.f.f1 && r.type === "Maison neuve") || (s.f.f2 && r.type === "Extension") || (s.f.f3 && r.type.indexOf("Piscine") === 0) || (s.f.f4 && big);
      const show = inTab(i, s.tab) && fm && (!q || (r.addr + " " + r.type).toLowerCase().indexOf(q) >= 0);
      if (show) shown++;
      const fresh = PRO ? st === "new" : r.age === 0;
      v["r" + n + "Show"] = !!show;
      v["r" + n + "Vis"] = show ? "inline" : "none";
      v["r" + n + "P"] = sel ? "true" : "false";
      v["r" + n + "Pick"] = () => this.setState({ sel: i, open: true, letter: false });
      v["r" + n + "Bg"] = sel ? "#f5f5f7" : "#ffffff";
      v["r" + n + "Edge"] = sel ? "#1d1d1f" : "transparent";
      v["r" + n + "Pin"] = sel ? "#1d1d1f" : fresh ? "#55555a" : "#a1a1a6";
      v["r" + n + "S"] = sel ? 1.3 : 1;
      if (PRO) {
        v["r" + n + "Status"] = LABEL[st];
        v["r" + n + "TagBg"] = TAG[st][0];
        v["r" + n + "TagInk"] = TAG[st][1];
      }
    });
    v.empty = shown === 0;
    ["f1", "f2", "f3", "f4"].forEach((k) => {
      const on = !!s.f[k];
      v[k] = () => this.setState({ f: { ...s.f, [k]: !on } });
      v[k + "P"] = on ? "true" : "false";
      v[k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      v[k + "Ink"] = on ? "#ffffff" : "#1d1d1f";
    });
    const r = ROWS[s.sel];
    const st = stOf(s.sel);
    Object.assign(v, {
      selNum: s.sel + 1,
      selType: r.type + " · " + r.surf,
      selTypeLow: r.type.toLowerCase(),
      selAddr: r.addr,
      selDate: r.date.toLowerCase(),
      selSurf: r.surf,
      selState: r.state,
      selParc: r.parc,
      selDist: r.dist,
      selAvis: r.avis,
      selWho: r.who || "",
      ficheHref: `/espace/${formule}/chantiers/${r.id}`,
    });
    if (PRO) Object.assign(v, { selStatus: LABEL[st], selTagBg: TAG[st][0], selTagInk: TAG[st][1] });
    const list = s.view === "list";
    Object.assign(v, {
      listView: list,
      mapView: !list,
      open: s.open,
      showList: () => this.setState({ view: "list" }),
      showMap: () => this.setState({ view: "map" }),
      listP: list ? "true" : "false",
      mapP: list ? "false" : "true",
      listBg: list ? "#ffffff" : "transparent",
      mapBg: list ? "transparent" : "#ffffff",
      listSh: list ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
      mapSh: list ? "none" : "0 1px 3px rgba(0,0,0,0.12)",
    });
    const wide = list && !s.open;
    Object.assign(v, {
      listFlex: wide ? "1 1 auto" : "0 0 340px",
      listLine: wide ? "transparent" : "#e8e8ed",
      panelDisp: wide ? "none" : "block",
      pinSz: wide ? "32px" : "24px",
      closeSel: () => this.setState({ open: false, letter: false }),
    });
    Object.assign(v, {
      mineP: s.mine ? "true" : "false",
      teamP: s.mine ? "false" : "true",
      mineBg: s.mine ? "#ffffff" : "transparent",
      teamBg: s.mine ? "transparent" : "#ffffff",
      mineSh: s.mine ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
      teamSh: s.mine ? "none" : "0 1px 3px rgba(0,0,0,0.12)",
      showMine: () => this.setState({ mine: true }),
      showTeam: () => this.setState({ mine: false }),
      scopeNote: s.mine ? "Les chantiers attribués à Lucas. Sarah et Karim ne voient pas les mêmes." : "Vue administrateur : tous les chantiers de l'équipe.",
    });
    v.setQ = (e: any) => this.setState({ q: e && e.target ? e.target.value : "" });
    v.letter = s.letter;
    v.openLetter = () => this.setState({ letter: true });
    v.closeLetter = () => this.setState({ letter: false });
    const mark = (x: Statut) => () => void setStatut(r.id, x);
    v.markDone = mark("done");
    v.markQuote = mark("quote");
    v.markWon = mark("won");
    v.markNo = mark("no");
    return v;
  }
  mobileVals(d: Vals): Vals {
    const o: Vals = {};
    const tabs = this.props.formule === "essentiel" ? ["t0", "t1", "t2"] : ["all", "new", "todo", "done", "quote"];
    tabs.forEach((k) => {
      const on = d["tab_" + k + "P"] === "true";
      o["m_tb_" + k] = on ? "#1d1d1f" : "#d9d9de";
      o["m_tbg_" + k] = on ? "#1d1d1f" : "#ffffff";
      o["m_tc_" + k] = on ? "#ffffff" : "#1d1d1f";
    });
    return o;
  }
}

// -------------------------------------------------------------------- Suivi
const STAGES: Statut[] = ["todo", "done", "quote", "won", "no"];
const WHO = ["Lucas", "Sarah", "Lucas", "Karim", "Sarah", "Karim", "Sarah"];

interface SuiviProps extends EspaceProps {
  rows: Chantier[];
}

/** Tableau de suivi : 5 colonnes. Les statuts sont partagés avec la page Chantiers (même session). */
export class SuiviLogic extends DCLogic<SuiviProps, any> {
  state = { who: "0", ms: {} as Record<string, any> };
  stages(): Statut[] {
    const { rows, session } = this.props;
    return Array.from({ length: 7 }, (_, i) => {
      const s = statutSuivi({ id: i + 1, st: rows[i]?.st }, session.statuts);
      return s === "new" ? "todo" : s;
    });
  }
  move(i: number, d: number) {
    const st = this.stages();
    const k = STAGES.indexOf(st[i]);
    void setStatut(i + 1, STAGES[Math.max(0, Math.min(STAGES.length - 1, k + d))]);
  }
  deskVals(): Vals {
    const s = this.state;
    const st = this.stages();
    const v: Vals = {};
    const vis = (i: number) => s.who === "0" || WHO[i] === COMMERCIAUX[Number(s.who) - 1];
    STAGES.forEach((k) => {
      v["n_" + k] = st.filter((x, i) => x === k && vis(i)).length;
    });
    st.forEach((x, i) => {
      const n = i + 1;
      STAGES.forEach((k) => {
        v["c" + n + "_" + k] = x === k && vis(i);
      });
      v["c" + n + "Prev"] = () => this.move(i, -1);
      v["c" + n + "Next"] = () => this.move(i, 1);
    });
    v.inProgress = v.n_todo + v.n_done + v.n_quote;
    const fin = v.n_won + v.n_no;
    v.rate = fin ? Math.round((100 * v.n_won) / fin) + " %" : "0 %";
    ["0", "1", "2", "3"].forEach((k) => {
      const on = s.who === k;
      v["w" + k] = () => this.setState({ who: k });
      v["w" + k + "P"] = on ? "true" : "false";
      v["w" + k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      v["w" + k + "Ink"] = on ? "#ffffff" : "#1d1d1f";
    });
    return v;
  }
  mobileVals(d: Vals): Vals {
    const o: Vals = {};
    const cur: Statut = this.ms.stage || "todo";
    const lab: Record<string, string> = { todo: "Marquer contacté", done: "Devis envoyé", quote: "Gagné", won: "Gagné", no: "Perdu" };
    STAGES.forEach((k) => {
      const on = cur === k;
      o["m_sg_" + k] = () => this.setMs({ stage: k });
      o["m_sg_" + k + "P"] = on ? "true" : "false";
      o["m_sg_" + k + "B"] = on ? "#1d1d1f" : "#d9d9de";
      o["m_sg_" + k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      o["m_sg_" + k + "C"] = on ? "#ffffff" : "#1d1d1f";
    });
    let any = false;
    for (let i = 1; i <= 7; i++) {
      const on = !!d["c" + i + "_" + cur];
      o["m_c" + i] = on;
      if (on) any = true;
    }
    o.m_noCard = !any;
    o.m_prevDisp = cur === "todo" ? "none" : "flex";
    o.m_nextLabel = lab[cur];
    return o;
  }
}

// ------------------------------------------------------------------- Fiche
const CODE_POSTAL: Record<string, string> = { Meylan: "38240", "Saint-Égrève": "38120", Échirolles: "38130", Crolles: "38920", Montbonnot: "38330" };
const FICHE_STATUTS: Statut[] = ["todo", "done", "quote", "won", "no"];

interface FicheProps extends EspaceProps {
  chantier: Chantier;
}

/** Fiche d'un chantier. Pour le n° 1, les textes sont ceux de la maquette ; pour les autres, ils sont déduits des données. */
export class FicheLogic extends DCLogic<FicheProps, any> {
  state = { letter: false, ms: {} as Record<string, any> };
  deskVals(): Vals {
    const { chantier: c, session, formule } = this.props;
    const v: Vals = { letter: this.state.letter, openLetter: () => this.setState({ letter: true }), closeLetter: () => this.setState({ letter: false }) };
    const cur = (session.statuts[c.id] ?? c.st ?? "todo") as Statut;
    const idx = Math.max(0, FICHE_STATUTS.indexOf(cur === "new" ? "todo" : cur));
    FICHE_STATUTS.forEach((st, i) => {
      const k = "s" + (i + 1);
      const on = idx === i;
      v[k] = () => void setStatut(c.id, st);
      v[k + "P"] = on ? "true" : "false";
      v[k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      v[k + "Ink"] = on ? "#ffffff" : "#1d1d1f";
      v[k + "Line"] = on ? "#1d1d1f" : "#d9d9de";
    });
    if (c.id !== 1) {
      const commune = c.addr.split(",").pop()!.trim();
      Object.assign(v, {
        fTitle: `${c.type} de ${c.surf}`,
        fAddr: CODE_POSTAL[commune] ? c.addr.replace(commune, `${CODE_POSTAL[commune]} ${commune}`) : c.addr,
        fDist: `À ${c.dist} de vous`,
        fState: c.state === "Déposé" ? "Pas encore autorisé" : "Déjà autorisé",
        fAvis: `« ${c.avis} »`,
        fRef: `PC 038 229 26 ${String(11 + c.id).padStart(5, "0")}`,
        fNature: c.type,
        fParc: c.parc,
        fSurf: c.surf,
        fDepose: c.age === 0 ? "Déposé aujourd'hui" : `Déposé le ${c.date}`,
        fDate: c.date,
      });
    }
    void formule;
    return v;
  }
  mobileVals(): Vals {
    return {
      m_sheet: !!this.ms.sheet,
      m_openSheet: () => this.setMs({ sheet: true }),
      m_closeSheet: () => this.setMs({ sheet: false }),
      m_stop: (e: any) => {
        if (e && e.stopPropagation) e.stopPropagation();
      },
    };
  }
}

// ------------------------------------------------------------------ Compte
/** Mon compte : résiliation en deux temps (active, asking, cancelled). */
export class CompteLogic extends DCLogic<EspaceProps, any> {
  state = { asking: false, ms: {} };
  deskVals(): Vals {
    const cancelled = this.props.session.resiliation === "cancelled";
    const asking = this.state.asking && !cancelled;
    return {
      active: !cancelled && !asking,
      asking,
      cancelled,
      askCancel: () => this.setState({ asking: true }),
      keep: () => this.setState({ asking: false }),
      confirmCancel: () => {
        this.setState({ asking: false });
        void resilier();
      },
      undo: () => {
        this.setState({ asking: false });
        void annulerResiliation();
      },
    };
  }
}

// ----------------------------------------------------------------- Critères
const DEPARTEMENTS = ["Isère", "Savoie", "Haute-Savoie", "Drôme", "Hautes-Alpes", "Rhône"];
const TYPES = ["Construction neuve", "Agrandissement", "Aménagement extérieur"];

/** Mes critères : métiers, zone, type et taille, alertes. « Enregistrer » écrit dans la session. */
export class CriteresLogic extends DCLogic<EspaceProps, any> {
  state: any;
  constructor(props: EspaceProps) {
    super(props);
    const c = props.session.criteres;
    const jsel: Record<number, boolean> = {};
    c.metiers.forEach((m) => {
      const i = METIERS_TOUS.indexOf(m);
      if (i >= 0) jsel[i + 1] = true;
    });
    const dep: Record<string, boolean> = {};
    c.departements.forEach((d) => {
      const i = DEPARTEMENTS.indexOf(d);
      if (i >= 0) dep["d" + (i + 1)] = true;
    });
    const typ: Record<string, boolean> = {};
    c.types.forEach((t) => {
      const i = TYPES.indexOf(t);
      if (i >= 0) typ["y" + (i + 1)] = true;
    });
    this.state = { jsel, jq: "", km: Math.min(c.km, PLANS[props.formule].km), al: { a1: c.emailMatin, a2: c.weekEnd }, typ, dep, fr: c.franceEntiere, saved: false, jfull: false, ms: {} };
  }
  save() {
    const s = this.state;
    const prev = this.props.session.criteres;
    const out: Criteres = {
      ...prev,
      metiers: METIERS_TOUS.filter((_, i) => s.jsel[i + 1]),
      km: s.km,
      departements: DEPARTEMENTS.filter((_, i) => s.dep["d" + (i + 1)]),
      franceEntiere: s.fr,
      types: TYPES.filter((_, i) => s.typ["y" + (i + 1)]),
      emailMatin: !!s.al.a1,
      weekEnd: !!s.al.a2,
    };
    void saveCriteres(out);
    this.setState({ saved: true });
  }
  deskVals(): Vals {
    const s = this.state;
    const v: Vals = {};
    const plan = PLANS[this.props.formule];
    v.km = s.km;
    v.zoneR = 30 + s.km * 4.4;
    v.setKm = (e: any) => this.setState({ km: Number(e && e.target ? e.target.value : s.km) || s.km, saved: false });
    ["a1", "a2"].forEach((k) => {
      const on = !!s.al[k];
      v[k] = () => this.setState({ al: { ...s.al, [k]: !on }, saved: false });
      v[k + "P"] = on ? "true" : "false";
      v[k + "Track"] = on ? "#1d1d1f" : "#d2d2d7";
      v[k + "Knob"] = on ? "21px" : "3px";
    });
    ["y1", "y2", "y3"].forEach((k) => {
      const on = !!s.typ[k];
      v[k] = () => this.setState({ typ: { ...s.typ, [k]: !on }, saved: false });
      v[k + "P"] = on ? "true" : "false";
      v[k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      v[k + "Ink"] = on ? "#ffffff" : "#1d1d1f";
    });
    ["d1", "d2", "d3", "d4", "d5", "d6"].forEach((k) => {
      const on = s.fr || !!s.dep[k];
      v[k] = () => this.setState({ fr: false, dep: { ...s.dep, [k]: !s.dep[k] }, saved: false });
      v[k + "P"] = on ? "true" : "false";
      v[k + "Bg"] = on ? "#1d1d1f" : "#ffffff";
      v[k + "Ink"] = on ? "#ffffff" : "#1d1d1f";
    });
    v.fr = () => this.setState({ fr: !s.fr, saved: false });
    v.frP = s.fr ? "true" : "false";
    v.frBg = s.fr ? "#1d1d1f" : "#ffffff";
    v.frInk = s.fr ? "#ffffff" : "#1d1d1f";
    v.saved = s.saved;
    v.save = () => this.save();

    const jLimit = plan.metiers;
    const jSel = s.jsel || {};
    const jq = (s.jq || "").trim().toLowerCase();
    const jN = Object.keys(jSel).filter((k) => jSel[k]).length;
    const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    let jShown = 0;
    METIERS_TOUS.forEach((name, i) => {
      const n = i + 1;
      const on = !!jSel[n];
      const hit = jq ? norm(name).indexOf(norm(jq)) >= 0 : i < 16;
      const show = !on && hit && jShown < 40;
      if (show) jShown++;
      v["j" + n + "Sel"] = on;
      v["j" + n + "Show"] = show;
      v["j" + n + "Tog"] = () => {
        if (on) {
          const c = { ...jSel };
          delete c[n];
          this.setState({ jsel: c, jfull: false, saved: false });
          return;
        }
        if (jLimit === 1) {
          this.setState({ jsel: { [n]: true }, jfull: false, saved: false });
          return;
        }
        if (jN >= jLimit) {
          this.setState({ jfull: true });
          return;
        }
        this.setState({ jsel: { ...jSel, [n]: true }, jfull: false, saved: false });
      };
    });
    v.jSetQ = (e: any) => this.setState({ jq: e && e.target ? e.target.value : "" });
    v.jCount = jLimit >= 999 ? jN + " choisis, sans limite" : jN + " sur " + jLimit;
    v.jLabel = jq ? (jShown ? jShown + " résultat" + (jShown > 1 ? "s" : "") : "Aucun métier trouvé. Écrivez nous pour l'ajouter.") : "Les plus demandés. Tapez pour chercher parmi 120 métiers.";
    v.jFull = !!s.jfull || jLimit === 1;
    v.jFullMsg = jLimit === 1 ? "Votre formule comprend 1 métier : en choisir un autre remplace le vôtre. " : "Vous avez atteint " + jLimit + " métiers. Retirez en un pour en ajouter un autre. ";
    return v;
  }
  mobileVals(d: Vals): Vals {
    return { m_unsaved: !d.saved };
  }
}
