import { useRef, type PointerEvent } from 'react';
import { useInView } from '../useInView';
import { LiveImage } from '../water/LiveImage';
import styles from './Projects.module.scss';
import { PROJECTS } from './projectList';
import { SliderControls } from './SliderControls';
import { useSlider } from './useSlider';

export function Projects() {
  const { ref, inView } = useInView<HTMLElement>(0.45);
  const slider = useSlider(PROJECTS.length, ref);
  const swipeFrom = useRef(0);

  const swipe = (event: PointerEvent) => {
    const distance = event.clientX - swipeFrom.current;
    if (event.pointerType === 'mouse' || Math.abs(distance) < 50) return;
    if (distance < 0) slider.next();
    else slider.back();
  };

  return (
    <section
      ref={ref}
      id="projects"
      className={styles.slider}
      data-visible={inView}
      data-forward={slider.forward}
      aria-roledescription="carousel"
      aria-label="Selected pools"
      onPointerDown={(event) => {
        swipeFrom.current = event.clientX;
      }}
      onPointerUp={swipe}
    >
      {PROJECTS.map((project, index) => {
        const state = index === slider.index ? 'active' : index === slider.previous ? 'previous' : 'idle';
        return (
          <article key={project.title} className={styles.slide} data-state={state} inert={state !== 'active'}>
            <LiveImage
              name={project.photo}
              sizes="(max-width: 767px) 260vw, 100vw"
              alt={project.alt}
              className={styles.picture}
              active={state !== 'idle'}
            />
            <div className={styles.copy}>
              <h3>
                <span>{project.title}</span>
              </h3>
              <p>{project.text}</p>
              <p className={styles.size}>{project.size}</p>
            </div>
          </article>
        );
      })}
      <h2 className={styles.heading}>Selected pools</h2>
      <SliderControls slider={slider} playing={inView} />
    </section>
  );
}
