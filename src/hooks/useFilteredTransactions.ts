import { useMemo } from "react";
import type { Transaction, TransactionFilter } from "../types/transaction";

export function useFilteredTransactions(
  transactions: Transaction[],
  filter: TransactionFilter
): Transaction[] {
  return useMemo(() => {
    return filter === 'all' ? transactions : transactions.filter(t => t.type === filter)
  }, [transactions, filter])
}
