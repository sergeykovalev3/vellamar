import styles from './Projects.module.scss';
import { PROJECTS } from './projectList';
import type { useSlider } from './useSlider';

interface Props {
  slider: ReturnType<typeof useSlider>;
  playing: boolean;
}

export function SliderControls({ slider, playing }: Props) {
  return (
    <div className={styles.controls} data-playing={playing}>
      {PROJECTS.map((project, index) => (
        <button
          key={project.title}
          type="button"
          className={styles.tab}
          aria-current={index === slider.index}
          onClick={() => slider.show(index)}
        >
          <span>{project.title}</span>
          {/* the filling line is also the timer that turns the slide */}
          <i onAnimationEnd={index === slider.index ? slider.next : undefined} />
        </button>
      ))}
      <button type="button" className={styles.arrow} aria-label="Previous pool" onClick={slider.back}>
        ←
      </button>
      <button type="button" className={styles.arrow} aria-label="Next pool" onClick={slider.next}>
        →
      </button>
    </div>
  );
}
