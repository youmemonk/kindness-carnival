'use client';

const ITEMS = [
  'Kindness Carnival',
  '1st May 2026',
  'Free Entry',
  '3:30 – 7:30 PM',
  'University of Surrey',
  'Supporting Adoption UK',
  'Family Friendly',
];

function MarqueeCopy({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="marquee-copy" aria-hidden={ariaHidden || undefined}>
      {ITEMS.map((item, i) => (
        <span key={i}>
          <span className="m-item">{item}</span>
          <span className="m-sep">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-inner">
        <MarqueeCopy />
        <MarqueeCopy ariaHidden />
      </div>
    </div>
  );
}
