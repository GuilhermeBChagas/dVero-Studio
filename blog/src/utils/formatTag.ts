export function formatTag(tag: string): string {
  return tag
    .replace(/-/g, ' ')
    .replace(/(^|\s)\S/g, (match) => match.toUpperCase());
}
