import type { Transaction } from '../types/transaction.ts';
import { formatAmount } from '../utils/format.ts';

interface TransactionListProps {
    transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
    if (transactions.length === 0) {
        return <p>Пока ни одной транзакции</p>
    }

    return (
        <ul>
            {transactions.map(t => (
                <li key={t.id}>
                    {t.type === 'income' ? '+' : '-'}
                    {formatAmount(t.amount)} - {t.category} ({t.date})
                </li>
            ))}
        </ul>
    )
}
