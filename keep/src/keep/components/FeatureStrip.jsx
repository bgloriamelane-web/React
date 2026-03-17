import Icon from "./Icon.jsx";

export default function FeatureStrip() {
  return (
    <section className="feature-strip" aria-label="Features">
      <div className="feature-pill">
        <Icon name="edit" size={18} />
        <span>Edit labels</span>
      </div>
      <div className="feature-pill">
        <span className="feature-emoji" aria-hidden="true">
          🌙
        </span>
        <span>Dark mode</span>
      </div>
      <div className="feature-pill">
        <span className="feature-emoji" aria-hidden="true">
          📅
        </span>
        <span>Reminders</span>
      </div>
      <div className="feature-pill">
        <span className="feature-emoji" aria-hidden="true">
          🔄
        </span>
        <span>Drag &amp; drop order</span>
      </div>
    </section>
  );
}

