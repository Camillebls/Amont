import type { Metadata } from "next";
import { MainPage } from "@/logic/pages/Main";

export const metadata: Metadata = { title: "Amont, page d'accueil" };

export default function Page() {
  return <MainPage />;
}
