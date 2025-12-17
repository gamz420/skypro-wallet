import { FormEvent, useMemo, useState } from "react";
import styles from "./NewExpenseForm.module.css";
import { CATEGORIES, Category, Expense } from "../../entities/expense";

type Props = {
  onAdd: (expense: Omit<Expense, "id">) => void;
};

function todayIso(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function NewExpenseForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("food");
  const [dateIso, setDateIso] = useState(todayIso());
  const [amount, setAmount] = useState<string>("");

  const amountNumber = useMemo(() => {
    const v = Number(String(amount).replace(",", "."));
    return Number.isFinite(v) ? v : NaN;
  }, [amount]);

  const canSubmit =
    title.trim().length > 0 &&
    !!category &&
    /^\d{4}-\d{2}-\d{2}$/.test(dateIso) &&
    Number.isFinite(amountNumber) &&
    amountNumber > 0;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    onAdd({
      title: title.trim(),
      category,
      dateIso,
      amount: Math.round(amountNumber),
    });

    setTitle("");
    setAmount("");
    setCategory("food");
    setDateIso(todayIso());
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Описание
        </label>
        <input
          id="title"
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Введите описание"
          autoComplete="off"
        />
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Категория</legend>

        <div className={styles.chips} role="radiogroup" aria-label="Категория">
          {CATEGORIES.map((c) => {
            const active = c.key === category;
            return (
              <button
                key={c.key}
                type="button"
                className={active ? styles.chipActive : styles.chip}
                onClick={() => setCategory(c.key)}
                role="radio"
                aria-checked={active}
              >
                <span aria-hidden="true">{c.emoji}</span>
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="date">
          Дата
        </label>
        <input
          id="date"
          className={styles.input}
          type="date"
          value={dateIso}
          onChange={(e) => setDateIso(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="amount">
          Сумма
        </label>
        <input
          id="amount"
          className={styles.input}
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Введите сумму"
          aria-describedby="amountHelp"
        />
        <div id="amountHelp" className={styles.help}>
          {amount.length === 0
            ? "Например: 3500"
            : !Number.isFinite(amountNumber) || amountNumber <= 0
              ? "Введите положительное число"
              : " "}
        </div>
      </div>

      <button className={styles.submit} type="submit" disabled={!canSubmit}>
        Добавить новый расход
      </button>
    </form>
  );
}
