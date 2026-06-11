export const BIRTH = { day: 19, month: 4, year: 2005 } as const;

export function reduce(n: number): number {
  while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
    n = String(n)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return n;
}

export function personalYear(year: number): number {
  return reduce(BIRTH.day + BIRTH.month + year);
}

export function personalMonth(year: number, month: number): number {
  return reduce(personalYear(year) + month);
}

export function personalDay(year: number, month: number, day: number): number {
  return reduce(personalMonth(year, month) + day);
}

export type LifeArea =
  | "beruf"
  | "beziehung"
  | "spirituell"
  | "finanzen"
  | "gesundheit";

export interface EnergyEntry {
  name: string;
  keywords: string[];
  intention: string;
  focusArea: LifeArea;
}

export const ENERGY_MAP: Record<number, EnergyEntry> = {
  1: {
    name: "Neubeginn",
    keywords: ["Initiative", "Führung", "Klarheit"],
    intention: "Einen Entschluss fassen und umsetzen — ohne zu warten.",
    focusArea: "beruf",
  },
  2: {
    name: "Verbindung",
    keywords: ["Zusammenarbeit", "Geduld", "Intuition"],
    intention: "Heute hören statt sprechen. Was sagen andere wirklich?",
    focusArea: "beziehung",
  },
  3: {
    name: "Ausdruck",
    keywords: ["Kreativität", "Freude", "Kommunikation"],
    intention: "Lass etwas raus — schreibe, sprich, gestalte. Ohne Ziel.",
    focusArea: "spirituell",
  },
  4: {
    name: "Aufbau",
    keywords: ["Struktur", "Disziplin", "Fundament"],
    intention: "Eine Sache gründlich erledigen, nicht drei halb.",
    focusArea: "beruf",
  },
  5: {
    name: "Wandel",
    keywords: ["Freiheit", "Bewegung", "Mut"],
    intention: "Etwas anders machen als sonst. Bewusst aus dem Muster treten.",
    focusArea: "gesundheit",
  },
  6: {
    name: "Verantwortung",
    keywords: ["Fürsorge", "Harmonie", "Heilung"],
    intention: "Wo trägst du heute Verantwortung — und tust du es wirklich?",
    focusArea: "beziehung",
  },
  7: {
    name: "Innenschau",
    keywords: ["Wissen", "Stille", "Tiefe"],
    intention: "Nicht produzieren — innehalten und hören, was wirklich da ist.",
    focusArea: "spirituell",
  },
  8: {
    name: "Kraft",
    keywords: ["Manifestation", "Reife", "Autorität"],
    intention: "Eine finanzielle oder strategische Entscheidung mutig treffen.",
    focusArea: "finanzen",
  },
  9: {
    name: "Vollendung",
    keywords: ["Loslassen", "Mitgefühl", "Weisheit"],
    intention: "Was darf heute abgeschlossen oder losgelassen werden?",
    focusArea: "spirituell",
  },
  11: {
    name: "Erleuchtung",
    keywords: ["Inspiration", "Kanal", "Vision"],
    intention: "Du bist heute Empfänger — schreibe auf, was durch dich kommt.",
    focusArea: "spirituell",
  },
  22: {
    name: "Meisterbauer",
    keywords: ["Vision", "Realisation", "Disziplin"],
    intention: "Verbinde deine größte Vision mit einem konkreten Schritt.",
    focusArea: "beruf",
  },
  33: {
    name: "Mitgefühl-Meister",
    keywords: ["Dienst", "Lehren", "Liebe"],
    intention: "Was kannst du heute geben, ohne eine Gegenleistung zu erwarten?",
    focusArea: "beziehung",
  },
};
