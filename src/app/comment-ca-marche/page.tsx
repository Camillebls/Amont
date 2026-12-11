import type { Metadata } from "next";
import { CommentPage } from "@/logic/pages/Comment";

export const metadata: Metadata = { title: "Amont, comment ça marche" };

export default function Page() {
  return <CommentPage />;
}
