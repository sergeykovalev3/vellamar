const files = import.meta.glob<string>('../assets/plan/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function texture(name: string): string {
  const found = files[`../assets/plan/${name}.webp`];
  if (!found) throw new Error(`Missing texture: ${name}`);
  return found;
}
