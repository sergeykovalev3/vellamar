import { texture } from './textures';

const SURFACES = [
  // each file is a mirrored 2×2 of the photo, so it repeats without seams
  ['travertine', 620],
  ['timber', 560],
  ['lawn', 640],
  ['gravel', 420],
] as const;

/** Materials of the drawing. One unit is a centimetre, so every tile has its true size. */
export function PlanDefs({ clip }: { clip: string }) {
  return (
    <defs>
      {SURFACES.map(([name, size]) => (
        <pattern key={name} id={name} width={size} height={size} patternUnits="userSpaceOnUse">
          <image href={texture(name)} width={size} height={size} preserveAspectRatio="none" />
        </pattern>
      ))}
      <pattern id="mosaic" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.2" />
      </pattern>
      <pattern id="caustics" width="420" height="420" patternUnits="userSpaceOnUse">
        <image href={texture('caustics')} width="420" height="420" preserveAspectRatio="none" />
      </pattern>
      <pattern id="caustics-far" width="610" height="610" patternUnits="userSpaceOnUse">
        <image href={texture('caustics')} width="610" height="610" preserveAspectRatio="none" />
      </pattern>
      <radialGradient id="lamp">
        <stop offset="0" stopColor="#fffbe0" />
        <stop offset="0.25" stopColor="#bff6ee" stopOpacity="0.75" />
        <stop offset="1" stopColor="#4fd8d0" stopOpacity="0" />
      </radialGradient>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      <clipPath id="water-clip">
        <path d={clip} />
      </clipPath>
    </defs>
  );
}
