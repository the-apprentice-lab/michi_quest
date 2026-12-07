// Mochi : la mascotte. Une boule de riz qui respire et cligne des yeux.
export default function Mochi({ size = 120, mood = "happy" }: { size?: number; mood?: "happy" | "sleepy" | "cheer" }) {
  return (
    <svg className="mochi" width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Mochi, la mascotte">
      <ellipse cx="60" cy="108" rx="34" ry="6" fill="#000" opacity="0.28" />
      <path d="M60 18c-26 0-42 20-42 46 0 22 14 40 42 40s42-18 42-40c0-26-16-46-42-46z" fill="#fff4fb" stroke="#ff9fd0" strokeWidth="3" />
      <path d="M40 22c6 8 14 10 20 10s14-2 20-10" fill="none" stroke="#ffd0e8" strokeWidth="2" strokeLinecap="round" />
      <g className="blink">
        {mood === "sleepy" ? (
          <>
            <path d="M40 62q6 5 12 0M68 62q6 5 12 0" stroke="#3b2a5c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="46" cy="62" rx="5" ry="6.5" fill="#3b2a5c" />
            <ellipse cx="74" cy="62" rx="5" ry="6.5" fill="#3b2a5c" />
            <circle cx="48" cy="60" r="1.8" fill="#fff" />
            <circle cx="76" cy="60" r="1.8" fill="#fff" />
          </>
        )}
      </g>
      <ellipse cx="36" cy="73" rx="8" ry="5" fill="#ff7fbf" opacity="0.55" />
      <ellipse cx="84" cy="73" rx="8" ry="5" fill="#ff7fbf" opacity="0.55" />
      {mood === "cheer" ? (
        <path d="M52 76q8 12 16 0z" fill="#e0457f" />
      ) : (
        <path d="M52 76q8 8 16 0" stroke="#3b2a5c" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      <path d="M60 14c0-6 6-10 12-8-1 6-6 10-12 8z" fill="#5eead4" stroke="#2bb39b" strokeWidth="1.5" />
    </svg>
  );
}
