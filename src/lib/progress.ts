const STORAGE_KEY = 'poke-arabic-caught-letters';

function readCaught(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function writeCaught(letters: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...letters]));
}

export function isCaught(letter: string): boolean {
  return readCaught().has(letter);
}

export function markCaught(letter: string) {
  const caught = readCaught();
  caught.add(letter);
  writeCaught(caught);
}

export function caughtCount(): number {
  return readCaught().size;
}

export function caughtLetters(): string[] {
  return [...readCaught()];
}
