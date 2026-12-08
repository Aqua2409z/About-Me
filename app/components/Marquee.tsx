const items = [
  { text: 'Available for internship 2026', outline: false },
  { text: 'Based in Ho Chi Minh', outline: true },
  { text: 'UI · UX · Branding', outline: false },
  { text: 'Năm 3 — Design student', outline: true },
];

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__item" key={copy} aria-hidden={copy === 1}>
            {items.map((it, i) => (
              <span key={i}>
                {it.outline ? <span className="outline">{it.text}</span> : it.text}
                <span className="dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
