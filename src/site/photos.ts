const files = import.meta.glob<string>('../assets/photos/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

function url(file: string): string {
  const found = files[`../assets/photos/${file}.webp`];
  if (!found) throw new Error(`Missing photo: ${file}`);
  return found;
}

/** Each photo ships in two widths; the browser picks one. */
export function photo(name: string) {
  return { src: url(`${name}-lg`), srcSet: `${url(`${name}-sm`)} 800w, ${url(`${name}-lg`)} 1600w` };
}
