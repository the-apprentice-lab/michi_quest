"use client";
import { useEffect, useState, ReactNode } from "react";
// Évite les écarts d'hydratation : le contenu dépend de la date et du stockage local.
export default function Mounted({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(true), []);
  return <>{ok ? children : fallback}</>;
}
