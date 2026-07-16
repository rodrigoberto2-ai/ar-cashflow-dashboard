interface StatTileProps {
  label: string;
  value: string;
  delta?: { text: string; tone: "good" | "critical" | "neutral" };
}

export default function StatTile({ label, value, delta }: StatTileProps) {
  const toneColor =
    delta?.tone === "good"
      ? "var(--status-good)"
      : delta?.tone === "critical"
        ? "var(--status-critical)"
        : "var(--text-muted)";

  return (
    <div
      className="rounded-xl p-5"
      style={{
        background: "var(--surface-1)",
        border: "1px solid var(--border)",
      }}
    >
      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
        {label}
      </div>
      <div
        className="tabular-nums mt-1 text-3xl font-semibold"
        style={{ color: "var(--text-primary)" }}
      >
        {value}
      </div>
      {delta && (
        <div className="mt-1 text-sm font-medium" style={{ color: toneColor }}>
          {delta.text}
        </div>
      )}
    </div>
  );
}
