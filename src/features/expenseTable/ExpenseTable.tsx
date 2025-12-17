import styles from "./ExpenseTable.module.css";
import { CATEGORIES, Expense } from "../../entities/expense";

type Props = {
  expenses: Expense[];
  onDelete: (id: string) => void;
  formatDate: (iso: string) => string;
  formatAmount: (value: number) => string;
};

export function ExpenseTable({
  expenses,
  onDelete,
  formatDate,
  formatAmount,
}: Props) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>

        <thead>
          <tr>
            <th scope="col">Описание</th>
            <th scope="col">Категория</th>
            <th scope="col">Дата</th>
            <th scope="col" className={styles.amountCol}>
              Сумма
            </th>
            <th scope="col" className={styles.actionsCol}>
              <span>Действия</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td className={styles.empty} colSpan={5}>
                Расходов нет — добавьте первый расход справа.
              </td>
            </tr>
          ) : (
            expenses.map((e) => {
              const cat = CATEGORIES.find((c) => c.key === e.category);
              return (
                <tr key={e.id}>
                  <td className={styles.title}>{e.title}</td>
                  <td className={styles.category}>
                    <span className={styles.catBadge}>
                      <span aria-hidden="true">{cat?.emoji}</span>
                      <span>{cat?.label ?? "—"}</span>
                    </span>
                  </td>
                  <td className={styles.date}>{formatDate(e.dateIso)}</td>
                  <td className={styles.amount}>{formatAmount(e.amount)}</td>
                  <td className={styles.actions}>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      onClick={() => onDelete(e.id)}
                      aria-label={`Удалить расход: ${e.title}`}
                      title="Удалить"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
