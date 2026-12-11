"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Route inconnue : retour à l'accueil du site. */
export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/");
  }, [router]);
  return null;
}
