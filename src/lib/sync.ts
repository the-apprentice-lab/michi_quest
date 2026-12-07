"use client";
import { useSyncExternalStore } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { adoptRemote, getState, subscribe, type State } from "./store";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const syncConfigured = Boolean(URL && KEY);

export type SyncStatus = "off" | "signed-out" | "syncing" | "ok" | "error";
export type SyncInfo = { status: SyncStatus; email: string | null; last: number; error: string };

let info: SyncInfo = { status: syncConfigured ? "signed-out" : "off", email: null, last: 0, error: "" };
const watchers = new Set<() => void>();
const setInfo = (patch: Partial<SyncInfo>) => {
  info = { ...info, ...patch };
  watchers.forEach((w) => w());
};
export const useSyncInfo = (): SyncInfo =>
  useSyncExternalStore(
    (cb) => { watchers.add(cb); return () => watchers.delete(cb); },
    () => info,
    () => info,
  );

let client: SupabaseClient | null = null;
export const supabase = (): SupabaseClient | null => {
  if (!syncConfigured) return null;
  return (client ??= createClient(URL!, KEY!));
};

let userId: string | null = null;
let lastSeen = 0; // updatedAt du dernier état envoyé ou reçu
let timer: ReturnType<typeof setTimeout> | undefined;
let started = false;

async function push(): Promise<void> {
  const sb = supabase();
  if (!sb || !userId) return;
  const s = getState();
  setInfo({ status: "syncing" });
  const { error } = await sb.from("app_state").upsert({ user_id: userId, state: s, updated_at: new Date().toISOString() });
  if (error) return setInfo({ status: "error", error: error.message });
  lastSeen = s.updatedAt;
  setInfo({ status: "ok", last: Date.now(), error: "" });
}

// Au moment de la connexion : le plus récent des deux côtés gagne.
export async function pullThenPush(): Promise<void> {
  const sb = supabase();
  if (!sb || !userId) return;
  setInfo({ status: "syncing" });
  const { data, error } = await sb.from("app_state").select("state").eq("user_id", userId).maybeSingle();
  if (error) return setInfo({ status: "error", error: error.message });
  const remote = data?.state as State | undefined;
  const local = getState();
  if (remote && remote.updatedAt > local.updatedAt) {
    lastSeen = remote.updatedAt;
    adoptRemote(remote);
    return setInfo({ status: "ok", last: Date.now(), error: "" });
  }
  await push();
}

export async function forceRestore(): Promise<void> {
  const sb = supabase();
  if (!sb || !userId) return;
  const { data, error } = await sb.from("app_state").select("state").eq("user_id", userId).maybeSingle();
  if (error) return setInfo({ status: "error", error: error.message });
  if (data?.state) {
    lastSeen = (data.state as State).updatedAt;
    adoptRemote(data.state as State);
    setInfo({ status: "ok", last: Date.now(), error: "" });
  }
}
export const forceSend = push;

export async function signIn(email: string): Promise<string | null> {
  const sb = supabase();
  if (!sb) return "La sauvegarde en ligne n'est pas configurée.";
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/compte` } });
  return error ? error.message : null;
}

export async function signOut(): Promise<void> {
  await supabase()?.auth.signOut();
}

export function startSync(): void {
  const sb = supabase();
  if (!sb || started) return;
  started = true;
  const apply = (uid: string | null, email: string | null) => {
    userId = uid;
    if (!uid) return setInfo({ status: "signed-out", email: null });
    setInfo({ email });
    void pullThenPush();
  };
  void sb.auth.getSession().then(({ data }) => apply(data.session?.user.id ?? null, data.session?.user.email ?? null));
  sb.auth.onAuthStateChange((_e, session) => apply(session?.user.id ?? null, session?.user.email ?? null));
  subscribe(() => {
    if (!userId || getState().updatedAt === lastSeen) return;
    clearTimeout(timer);
    timer = setTimeout(() => void push(), 2000);
  });
  // dernier envoi avant de quitter l'onglet
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && userId && getState().updatedAt !== lastSeen) void push();
  });
}
