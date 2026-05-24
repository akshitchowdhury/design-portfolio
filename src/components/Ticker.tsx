const items = [
  'UI/UX Design',
  'Brand Identity',
  'Illustration',
  'Print Design',
  'Digital Campaigns',
  'Art Direction',
  'Packaging Design',
  'Visual Storytelling',
  'Web Design',
  'Typography',
];

const track = [...items, ...items, ...items, ...items];

export default function Ticker() {
  return (
    <div className="py-4 bg-camel overflow-hidden">
      <div className="animate-marquee">
        {track.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-0"
          >
            <span className="text-navy/30 text-base px-3">✦</span>
            <span className="text-navy text-xs font-medium uppercase tracking-[0.12em] pr-3">
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
