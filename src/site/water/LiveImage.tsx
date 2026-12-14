import { useEffect, useRef, useState } from 'react';
import { photo } from '../photos';
import styles from './LiveImage.module.scss';
import type { WaterName } from './scenes';
import { useLivingWater } from './useLivingWater';

interface LiveImageProps {
  name: WaterName;
  alt: string;
  sizes: string;
  className?: string | undefined;
  /** Stacked pictures switch the hidden ones off. */
  active?: boolean;
  eager?: boolean;
  /** Rings under the cursor and the odd drop. The quiet swell stays either way. */
  interactive?: boolean;
}

/** A photograph whose water never stands still. Set --focus to move the crop. */
export function LiveImage({ name, alt, sizes, className = '', active = true, eager = false, interactive = true }: LiveImageProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useLivingWater(canvas, image, name, active, interactive);
  // a photograph surfaces gently once it has arrived, instead of popping in
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (image.current?.complete) setReady(true);
  }, []);

  return (
    <div className={`${styles.live} ${className}`} data-ready={ready}>
      <img
        ref={image}
        onLoad={() => setReady(true)}
        {...photo(name)}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
      />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
