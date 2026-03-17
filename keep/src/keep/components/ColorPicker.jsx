const COLORS = [
  { id: "default", label: "Default" },
  { id: "red", label: "Coral" },
  { id: "orange", label: "Peach" },
  { id: "yellow", label: "Sand" },
  { id: "green", label: "Mint" },
  { id: "teal", label: "Teal" },
  { id: "blue", label: "Fog" },
  { id: "purple", label: "Lavender" },
  { id: "pink", label: "Blossom" },
  { id: "gray", label: "Slate" },
];

export default function ColorPicker({ value, onChange }) {
  return (
    <div className="color-row" role="radiogroup" aria-label="Note color">
      {COLORS.map((c) => (
        <button
          key={c.id}
          type="button"
          className={`color-dot color-${c.id} ${value === c.id ? "is-selected" : ""}`}
          onClick={() => onChange(c.id)}
          aria-label={c.label}
          aria-pressed={value === c.id}
        />
      ))}
    </div>
  );
}

