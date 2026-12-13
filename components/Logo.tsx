// Logo tipográfico da identidade Dépayser: "dépayser." (Poppins ExtraBold) com ponto dourado.

export function Wordmark({ sub = true, className = "" }: { sub?: boolean; className?: string }) {
  return (
    <span className={`wm ${className}`.trim()}>
      <span className="wm-word">
        dépayser<span className="wm-dot">.</span>
      </span>
      {sub && <span className="wm-sub">academy</span>}
    </span>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`mono ${className}`.trim()} aria-hidden="true">
      dp<span className="wm-dot">.</span>
    </span>
  );
}
