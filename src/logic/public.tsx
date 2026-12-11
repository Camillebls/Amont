"use client";
import { connecter, demanderExemple, inscrire, METIERS_TOUS, PLANS, retirerAdresse, type Formule } from "@/lib/data";
import { lireSession } from "@/lib/session/store";
import type { Vals } from "@/lib/dc";
import { champsAutour, DCLogic, observeTop, scrollVals, type BaseProps } from "./base";

/** Accueil du site. */
export class MainLogic extends DCLogic<BaseProps, any> {
  observer?: IntersectionObserver;
  topMark = observeTop(this, (scrolled) => this.setState({ scrolled }));
  state = { sent: false, scrolled: false, ms: {} };
  componentWillUnmount() {
    this.observer?.disconnect();
  }
  deskVals(): Vals {
    return {
      topMark: this.topMark,
      ...scrollVals(this.state.scrolled),
      sent: this.state.sent,
      send: (e: any) => {
        const [commune = "", email = ""] = champsAutour(e?.currentTarget);
        void demanderExemple(commune, email);
        this.setState({ sent: true });
      },
    };
  }
  mobileVals(d: Vals): Vals {
    return { ...this.menuVals(), m_notSent: !d.sent };
  }
}

/** Comment ça marche et Exemple de fiche : en tête qui réagit au défilement et menu téléphone. */
export class ScrollPageLogic extends DCLogic<BaseProps, any> {
  observer?: IntersectionObserver;
  topMark = observeTop(this, (scrolled) => this.setState({ scrolled }));
  state = { scrolled: false, ms: {} };
  componentWillUnmount() {
    this.observer?.disconnect();
  }
  deskVals(): Vals {
    return { topMark: this.topMark, ...scrollVals(this.state.scrolled) };
  }
  mobileVals(): Vals {
    return this.menuVals();
  }
}

export class LegalLogic extends DCLogic<BaseProps, any> {
  state = { ms: {} };
  deskVals(): Vals {
    return {};
  }
  mobileVals(): Vals {
    return this.menuVals();
  }
}

export class RetirerLogic extends DCLogic<BaseProps, any> {
  state = { sent: false, ms: {} };
  deskVals(): Vals {
    return {
      sent: this.state.sent,
      send: (e: any) => {
        const [adresse = "", commune = "", email = ""] = champsAutour(e?.currentTarget);
        void retirerAdresse({ adresse, commune, email });
        this.setState({ sent: true });
      },
    };
  }
  mobileVals(): Vals {
    return this.menuVals();
  }
}

export class ConnexionLogic extends DCLogic<BaseProps, any> {
  state = { forgot: false, sent: false, ms: {} };
  deskVals(): Vals {
    const f = this.state.forgot;
    return {
      forgot: f,
      notForgot: !f,
      sent: this.state.sent,
      toForgot: () => this.setState({ forgot: true, sent: false }),
      back: () => this.setState({ forgot: false }),
      reset: () => this.setState({ sent: true }),
      // « Se connecter » mène à l'accueil de la dernière formule utilisée (Pro par défaut)
      loginHref: `/espace/${lireSession().formule}/accueil`,
      login: (e: any) => {
        const [email = "", mdp = ""] = champsAutour(e?.currentTarget);
        void connecter(email, mdp);
      },
    };
  }
}

/** Inscription en 4 étapes : formule, métiers, zone, compte. */
export class InscriptionLogic extends DCLogic<BaseProps & { initiale: Formule }, any> {
  constructor(props: BaseProps & { initiale: Formule }) {
    super(props);
    const plan = props.initiale;
    this.state = { jsel: { 1: true }, jq: "", step: 1, plan, km: Math.min(30, PLANS[plan].km), ms: {} };
  }
  deskVals(): Vals {
    const s = this.state;
    const v: Vals = {};
    [1, 2, 3, 4].forEach((i) => {
      v["s" + i] = s.step === i;
      v["pb" + i] = s.step >= i ? "#1d1d1f" : "#e8e8ed";
      v["pw" + i] = s.step === i ? "600" : "500";
      v["pc" + i] = s.step >= i ? "#1d1d1f" : "#86868b";
    });
    v.next = () => this.setState({ step: Math.min(4, s.step + 1) });
    v.prev = () => this.setState({ step: Math.max(1, s.step - 1) });
    const KEYS: Record<string, Formule> = { e: "essentiel", p: "pro", n: "entreprise" };
    Object.keys(KEYS).forEach((k) => {
      const on = s.plan === KEYS[k];
      v[k + "P"] = on ? "true" : "false";
      v[k + "Border"] = on ? "2px solid #1d1d1f" : "1px solid #d9d9de";
      v[k + "Radio"] = on ? "6px solid #1d1d1f" : "1.5px solid #86868b";
      v[k + "Pick"] = () => {
        const lim = PLANS[KEYS[k]].metiers;
        let sel = s.jsel;
        const keys = Object.keys(sel).filter((x) => sel[x]);
        if (keys.length > lim) {
          sel = {};
          keys.slice(0, lim).forEach((x) => {
            sel[x] = true;
          });
        }
        this.setState({ plan: KEYS[k], jsel: sel, km: Math.min(s.km, PLANS[KEYS[k]].km) });
      };
    });
    const pl = PLANS[s.plan as Formule];
    v.doneHref = `/espace/${s.plan}/accueil`;
    v.finish = () => {
      const noms = METIERS_TOUS.filter((_, i) => s.jsel[i + 1]);
      void inscrire({ formule: s.plan, metiers: noms, km: s.km });
    };
    v.planName = pl.nom;
    v.planPrice = pl.prix + " / mois";
    v.metHint = pl.metiers === 1 ? "Votre formule comprend 1 métier." : pl.metiers === 3 ? "Jusqu'à 3 métiers avec Pro." : "Tous les métiers avec Entreprise : choisissez ceux à suivre en priorité.";
    v.isEnt = s.plan === "entreprise";
    v.notEnt = s.plan !== "entreprise";
    v.zoneHint = s.plan === "entreprise" ? "Choisissez vos départements, ou toute la France." : "Jusqu'à " + pl.km + " km autour de votre entreprise.";
    v.km = s.km;
    v.kmMax = pl.km;
    v.zoneR = 30 + s.km * 4.4;
    v.setKm = (e: any) => this.setState({ km: Number(e && e.target ? e.target.value : s.km) || s.km });
    v.sumZone = s.plan === "entreprise" ? "Isère, Savoie" : s.km + " km autour de Grenoble";

    const jLimit = pl.metiers;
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
          this.setState({ jsel: c, jfull: false });
          return;
        }
        if (jLimit === 1) {
          this.setState({ jsel: { [n]: true }, jfull: false });
          return;
        }
        if (jN >= jLimit) {
          this.setState({ jfull: true });
          return;
        }
        this.setState({ jsel: { ...jSel, [n]: true }, jfull: false });
      };
    });
    v.jSetQ = (e: any) => this.setState({ jq: e && e.target ? e.target.value : "" });
    v.jq = s.jq;
    v.jCount = jLimit >= 999 ? jN + " choisis, sans limite" : jN + " sur " + jLimit;
    v.jLabel = jq ? (jShown ? jShown + " résultat" + (jShown > 1 ? "s" : "") : "Aucun métier trouvé. Écrivez nous pour l'ajouter.") : "Les plus demandés. Tapez pour chercher parmi 120 métiers.";
    v.jFull = !!s.jfull || jLimit === 1;
    v.jFullMsg = jLimit === 1 ? "Votre formule comprend 1 métier : en choisir un autre remplace le vôtre. " : "Vous avez atteint " + jLimit + " métiers. Retirez en un pour en ajouter un autre. ";
    const names = METIERS_TOUS.filter((_, i) => jSel[i + 1]);
    v.sumMet = names.length ? names.join(", ") : "aucun pour l'instant";
    return v;
  }
  mobileVals(d: Vals): Vals {
    return { m_step: [1, 2, 3, 4].find((i) => d["s" + i]) || 1, m_notS1: !d.s1, m_notS4: !d.s4 };
  }
}
