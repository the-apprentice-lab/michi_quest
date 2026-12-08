"use client";
import { useState } from "react";
import { forceRestore, forceSend, signIn, signOut, syncConfigured, useSyncInfo } from "@/lib/sync";

export default function Compte() {
  const info = useSyncInfo();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  if (!syncConfigured)
    return (
      <main>
        <h1>Mon compte</h1>
        <p className="muted">Cette page sert à te connecter pour retrouver ta progression sur tous tes appareils.</p>
        <div className="card">
          <p>La sauvegarde n'est pas encore configurée. Tes données restent dans ce navigateur uniquement.</p>
          <p>Il faut créer un projet Supabase gratuit puis renseigner <code>NEXT_PUBLIC_SUPABASE_URL</code> et <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> sur Vercel. Le pas à pas est dans le README, section « Sauvegarde en ligne ».</p>
        </div>
      </main>
    );

  return (
    <main>
      <h1>Mon compte</h1>
      <p className="muted">Connecte-toi pour retrouver ta progression sur tous tes appareils.</p>
      <div className="card">
        {info.email ? (
          <>
            <p>Connectée avec <b>{info.email}</b>.</p>
            <p>
              <span className={`chip ${info.status === "ok" ? "green" : info.status === "error" ? "pink" : ""}`}>
                {info.status === "ok" ? "à jour" : info.status === "syncing" ? "synchronisation…" : info.status === "error" ? "erreur" : "en attente"}
              </span>
              {info.last > 0 && <span className="sub"> dernière synchro à {new Date(info.last).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>}
            </p>
            {info.error && <p style={{ color: "var(--red)" }}>{info.error}</p>}
            <p className="sub">Chaque changement est envoyé 2 secondes après. Si tu travailles sur deux appareils en même temps, la version la plus récente écrase l'autre : recharge la page avant de reprendre sur un second appareil.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="btn" onClick={() => void forceSend()}>Envoyer maintenant</button>
              <button className="btn ghost" onClick={() => { if (confirm("Remplacer les données de cet appareil par celles du serveur ?")) void forceRestore(); }}>Récupérer depuis le serveur</button>
              <button className="btn ghost" onClick={() => void signOut()}>Se déconnecter</button>
            </div>
          </>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const err = await signIn(email.trim());
              setMsg(err ?? "Lien envoyé. Ouvre le mail sur cet appareil et clique dessus.");
            }}
          >
            <p>Entre ton e-mail : tu reçois un lien de connexion, pas de mot de passe.</p>
            <input type="email" required placeholder="ton@email.fr" aria-label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />{" "}
            <button className="btn" type="submit">Recevoir le lien</button>
            {msg && <p className="sub" role="status">{msg}</p>}
          </form>
        )}
      </div>
    </main>
  );
}
