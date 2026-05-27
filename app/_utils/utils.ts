export function sort<T>(array: T[]): T[] {
  return array.sort(() => Math.random() - 0.5);
}

export function decodeHTMLEntity(str: string): string {
  const entityMap: Record<string, string> = {
    "&#039;": "'",
    "&quot;": '"',
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
  };

  return str.replace(/&#?\w+;/g, (match) => entityMap[match] || match);
}
