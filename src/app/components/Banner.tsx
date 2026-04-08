import Image from 'next/image';

export default function Banner() {
  return (
    <div className="banner reveal" id="banner">
      <Image
        className="banner-img"
        src="/banner.webp"
        alt="Kindness Carnival — 1st May 2026, 3:30 PM to 7:30 PM, The Front Room, University of Surrey. Free Entry."
        width={1200}
        height={428}
        priority
        style={{ width: '100%', height: 'auto' }}
      />
    </div>
  );
}
