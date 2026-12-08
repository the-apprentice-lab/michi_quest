"use client";
import { useEffect, useState } from "react";
import { today } from "./dates";

export function useToday(): string {
  const [day, setDay] = useState(today);
  useEffect(() => {
    const tick = () => setDay(today());
    const t = setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", tick); };
  }, []);
  return day;
}
