import { useEffect, useMemo, useState } from "react";
import s from "./App.module.css";
import {
  Category,
  CATEGORIES,
  Expense,
  formatRub,
  formatUiDate,
  parseIsoDateToMs,
} from "../entities/expense";
import { ExpenseTable } from "../features/expenseTable/ExpenseTable";
import { NewExpenseForm } from "../features/newExpense/NewExpenseForm";

const LS_KEY = "skypro_wallet_expenses_v1";

function seedExpenses(): Expense[] {
  const seed: Omit<Expense, "id">[] = [
    { title: "Пятерочка", category: "food", dateIso: "2024-07-03", amount: 3500 },
    { title: "Яндекс Такси", category: "transport", dateIso: "2024-07-03", amount: 730 },
    { title: "Аптека Вита", category: "other", dateIso: "2024-07-03", amount: 1200 },
    { title: "Бургер Кинг", category: "food", dateIso: "2024-07-03", amount: 950 },
    { title: "Деливери", category: "food", dateIso: "2024-07-02", amount: 1320 },
    { title: "Кофейня №1", category: "food", dateIso: "2024-07-02", amount: 400 },
    { title: "Бильярд", category: "fun", dateIso: "2024-06-29", amount: 600 },
    { title: "Перекрёсток", category: "food", dateIso: "2024-06-29", amount: 2360 },
    { title: "Лукойл", category: "transport", dateIso: "2024-06-29", amount: 1000 },
    { title: "Летуаль", category: "other", dateIso: "2024-06-29", amount: 4300 },
  ];

  return seed.map((e) => ({ ...e, id: crypto.randomUUID() }));
}

function readFromStorage(): Expense[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return seedExpenses();
    const parsed = JSON.parse(raw) as Expense[];
    if (!Array.isArray(parsed)) return seedExpenses();
    return parsed;
  } catch {
    return seedExpenses();
  }
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => readFromStorage());

  const [filterCategory, setFilterCategory] = useState<Category | "all">("all");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const visibleExpenses = useMemo(() => {
    const filtered =
      filterCategory === "all"
        ? expenses
        : expenses.filter((e) => e.category === filterCategory);

    const sorted = [...filtered].sort((a, b) => {
      const da = parseIsoDateToMs(a.dateIso);
      const db = parseIsoDateToMs(b.dateIso);
      return sortDir === "desc" ? db - da : da - db;
    });

    return sorted;
  }, [expenses, filterCategory, sortDir]);

  const total = useMemo(() => {
    return visibleExpenses.reduce((acc, e) => acc + e.amount, 0);
  }, [visibleExpenses]);

  function addExpense(next: Omit<Expense, "id">) {
    setExpenses((prev) => [{ ...next, id: crypto.randomUUID() }, ...prev]);
  }

  function removeExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div>
      <header className={s.header}>
        <div className="container">
          <div className={s.headerInner}>
            <a className={s.brand} href="#" aria-label="Skypro.Wallet">
              <img src="/images/logo.png" alt="logo" />
            </a>

            <nav className={s.nav} aria-label="Основная навигация">
              <a className={s.navLinkActive} href="#">
                Мои расходы
              </a>
              <a className={s.navLink} href="#" aria-disabled="true">
                Анализ расходов
              </a>
            </nav>

            <button className={s.logoutBtn} type="button">
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className={s.titleRow} aria-labelledby="page-title">
          <h1 id="page-title" className={s.h1}>
            Мои расходы
          </h1>
          <div className={s.total} aria-label="Итого по видимым расходам">
            <span className={s.totalLabel}>Итого:</span>
            <span className={s.totalValue}>{formatRub(total)}</span>
          </div>
        </section>

        <div className={s.grid}>
          <section className={s.card} aria-labelledby="table-title">
            <header className={s.cardHeader}>
              <h2 id="table-title" className={s.cardTitle}>
                Таблица расходов
              </h2>

              <div className={s.controls}>
                <label className={s.control}>
                  <span className={s.controlText}>
                    Фильтровать по категории
                  </span>
                  <select
                    className={s.select}
                    value={filterCategory}
                    onChange={(e) =>
                      setFilterCategory(e.target.value as Category | "all")
                    }
                  >
                    <option value="all">Все</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  className={s.sortBtn}
                  onClick={() =>
                    setSortDir((d) => (d === "desc" ? "asc" : "desc"))
                  }
                  aria-label={`Сортировать по дате: сейчас ${
                    sortDir === "desc" ? "сначала новые" : "сначала старые"
                  }`}
                >
                  Сортировать по <span className={s.sortLink}>дате</span>
                  <span className={s.sortArrow} aria-hidden="true">
                    {sortDir === "desc" ? "▼" : "▲"}
                  </span>
                </button>
              </div>
            </header>

            <ExpenseTable
              expenses={visibleExpenses}
              onDelete={removeExpense}
              formatDate={formatUiDate}
              formatAmount={formatRub}
            />
          </section>

          <aside className={s.card} aria-labelledby="form-title">
            <h2 id="form-title" className={s.sidebarTitle}>
              Новый расход
            </h2>
            <NewExpenseForm onAdd={addExpense} />
          </aside>
        </div>
      </main>

      <footer className={s.footer}>
        <div className="container">
          <small className={s.footerText}>
            Данные сохраняются в localStorage.
          </small>
        </div>
      </footer>
    </div>
  );
}
