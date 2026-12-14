import { DECKS, type Design } from '../domain/design';
import styles from './Plan.module.scss';
import { Presence } from './Presence';
import { texture } from './textures';

/** Lawn, surround and the things that stand on them. */
export function Ground({ design }: { design: Design }) {
  const w = (design.length + 2 * design.deckWidth) * 100;
  const h = (design.width + 2 * design.deckWidth) * 100;
  const box = { x: -w / 2, y: -h / 2, width: w, height: h };

  return (
    <g>
      <rect x="-3000" y="-2000" width="6000" height="4000" fill="url(#lawn)" />
      <Presence on={design.deck !== 'lawn'}>
        <rect {...box} fill="#08140c" opacity="0.35" filter="url(#soft)" />
      </Presence>
      {/* one surface fades into the next */}
      {DECKS.filter((deck) => deck.id !== 'lawn').map((deck) => (
        <Presence key={deck.id} on={design.deck === deck.id}>
          <rect {...box} fill={`url(#${deck.id})`} />
        </Presence>
      ))}
    </g>
  );
}

export function Objects({ design }: { design: Design }) {
  const { furniture } = design;
  const halfL = design.length * 50;
  const halfW = design.width * 50;
  const edge = design.deckWidth * 100;
  const loungerY = -halfW - Math.max(edge, 230) + 6;

  return (
    <g className={styles.objects}>
      <Presence on={furniture.planting}>
        <image href={texture('shrubs')} x={-halfL} y={halfW + edge - 20} width={halfL * 2} height="190" preserveAspectRatio="xMidYMid slice" />
      </Presence>
      <Presence on={furniture.loungers}>
        <image href={texture('loungers')} x={-30} y={loungerY} width="220" height="220" />
      </Presence>
      <Presence on={furniture.parasol}>
        <image href={texture('parasol')} x={160} y={loungerY - 10} width="250" height="250" />
      </Presence>
      <Presence on={furniture.tree}>
        <image href={texture('tree')} x={-halfL - edge - 190} y={-halfW - edge - 190} width="420" height="420" />
      </Presence>
    </g>
  );
}
