import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { useTransactions } from './hooks/useTransactions'
import { getBalance } from './utils/balance'
import { formatAmount } from './utils/format'
import type { TransactionFilter } from './types/transaction'
import { useState } from 'react'
import { useFilteredTransactions } from './hooks/useFilteredTransactions'


function App() {

  const { transactions, addTransaction, removeTransaction } = useTransactions()

  const [filter, setFilter] = useState<TransactionFilter>('all')
  const filtered = useFilteredTransactions(transactions, filter)

  const filteredBalance = getBalance(filtered)
  const balance = getBalance(transactions)

  return (
    <div>
      <h1>Hackount</h1>
      <p>home accounting</p>
      <p>Баланс: {formatAmount(balance)}</p>
      <TransactionForm onAdd={addTransaction} />
      <select value={filter} onChange={e => setFilter(e.target.value as TransactionFilter)}>
        <option value="all">Все</option>
        <option value="income">Доходы</option>
        <option value="expense">Расходы</option>
      </select>
      <TransactionList
        transactions={filtered}
        onRemove={removeTransaction}
      />
      <p><i>Итого: {formatAmount(filteredBalance)}</i></p>
    </div>
  )
}

export default App
