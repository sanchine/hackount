import type { Transaction } from '../types/transaction.ts';
import { formatAmount } from '../utils/format.ts';

interface TransactionListProps {
  transactions: Transaction[];
  onRemove: (id: string) => void
}

export function TransactionList({ transactions, onRemove }: TransactionListProps) {
    if (transactions.length === 0) {
        return <p>Пока ни одной транзакции</p>
    }

    return (
        <ul>
            {transactions.toReversed().map(t => (
                <li key={t.id}>
                    {t.type === 'income' ? '+' : '-'}
                    {formatAmount(t.amount)} - {t.category} ({t.date})
                    {t.note ? ` — ${t.note}` : ''}
                    <button onClick={() => onRemove(t.id)}> × </button>
                </li>
            ))}
        </ul>
    )
}
