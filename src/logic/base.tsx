"use client";
import { Component, type ComponentType } from "react";
import { METIERS_TOUS } from "@/lib/data";
import type { Vals } from "@/lib/dc";

/** Gabarit généré depuis la maquette : reçoit les valeurs calculées par la logique de la page. */
export type Tpl = ComponentType<{ v: Vals; names: string[] }>;
export interface BaseProps {
  tpl: Tpl;
}

/**
 * Base des pages : `deskVals()` calcule les valeurs de la version ordinateur, `mobileVals(d)` celles du
 * téléphone. Les deux mises en page partagent le même état (même composant, un seul DOM par gabarit
 * affiché par les règles CSS `.d-only` / `.m-only`).
 */
export abstract class DCLogic<P extends BaseProps = BaseProps, S = any> extends Component<P, S> {
  abstract deskVals(): Vals;
  mobileVals(d: Vals): Vals {
    void d;
    return {};
  }
  /** État propre à la version téléphone (menu, panneaux). */
  get ms(): Record<string, any> {
    return (this.state as any).ms || {};
  }
  setMs(o: Record<string, any>) {
    this.setState({ ms: { ...this.ms, ...o } } as any);
  }
  menuVals(): Vals {
    return { m_menu: !!this.ms.menu, m_openMenu: () => this.setMs({ menu: true }), m_closeMenu: () => this.setMs({ menu: false }) };
  }
  render() {
    const d = this.deskVals();
    const v = { ...d, ...this.mobileVals(d) };
    const T = (this.props as BaseProps).tpl;
    return <T v={v} names={METIERS_TOUS} />;
  }
}

/** Valeurs des champs de formulaire autour d'un bouton (formulaires de la maquette sans balise form). */
export function champsAutour(el: EventTarget | null): string[] {
  let n = el as HTMLElement | null;
  while (n && n.querySelectorAll("input").length < 2 && n.parentElement) n = n.parentElement;
  return n ? Array.from(n.querySelectorAll("input")).map((i) => i.value) : [];
}

/** Défilement : repère en haut de page observé par un IntersectionObserver (en tête de l'accueil). */
export function observeTop(owner: { observer?: IntersectionObserver }, set: (scrolled: boolean) => void) {
  return (el: HTMLElement | null) => {
    owner.observer?.disconnect();
    if (!el || typeof IntersectionObserver === "undefined") return;
    owner.observer = new IntersectionObserver((entries) => set(!entries[0].isIntersecting));
    owner.observer.observe(el);
  };
}
export const scrollVals = (down: boolean): Vals => ({
  symbolMove: down ? "scale(1.18)" : "scale(1)",
  wordOpacity: down ? 0 : 1,
  wordMove: down ? "translateX(-14px)" : "translateX(0)",
  barShadow: down ? "0 6px 24px rgba(0,0,0,0.07)" : "0 0 0 rgba(0,0,0,0)",
});
