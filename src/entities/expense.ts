export type Category =
  | "food"
  | "transport"
  | "home"
  | "fun"
  | "education"
  | "other";

export type Expense = {
  id: string;
  title: string;
  category: Category;
  dateIso: string;
  amount: number;
};

export const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "food", label: "Еда", emoji: "🍽️" },
  { key: "transport", label: "Транспорт", emoji: "🚗" },
  { key: "home", label: "Жильё", emoji: "🏠" },
  { key: "fun", label: "Развлечения", emoji: "🎉" },
  { key: "education", label: "Образование", emoji: "🎓" },
  { key: "other", label: "Другое", emoji: "🧾" },
];

export function parseIsoDateToMs(iso: string): number {
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

export function formatUiDate(iso: string): string {
  // YYYY-MM-DD -> DD.MM.YYYY
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const [, y, mo, d] = m;
  return `${d}.${mo}.${y}`;
}

export function formatRub(value: number): string {
  const v = Math.round(value);
  return new Intl.NumberFormat("ru-RU").format(v) + " ₽";
}
