/** Four photographs of one view. `at` is where each sits on the sun's arc, 0–1. */
export const MOMENTS = [
  {
    name: 'Morning',
    time: '07:00',
    at: 0.08,
    photo: 'hour-dawn' as const,
    line: 'Mist still in the valley and nobody else awake.',
  },
  {
    name: 'Noon',
    time: '13:00',
    at: 0.36,
    photo: 'hero-day' as const,
    line: 'The sun straight down to the floor, the water at its clearest.',
  },
  {
    name: 'Sunset',
    time: '19:30',
    at: 0.64,
    photo: 'hour-sunset' as const,
    line: 'The surface takes the whole sky.',
  },
  {
    name: 'Night',
    time: '23:00',
    at: 0.92,
    photo: 'hour-night' as const,
    line: 'Lit from inside, the pool becomes the lamp of the garden.',
  },
];
