import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { useTransactions } from './hooks/useTransactions'
import { getBalance } from './utils/balance'
import { formatAmount } from './utils/format'


function App() {

  const { transactions, addTransaction, removeTransaction } = useTransactions()

  const balance = getBalance(transactions)

  return (
    <div>
      <h1>Hackount</h1>
      <p>home accounting</p>
      <TransactionForm onAdd={addTransaction} />
      <p>Баланс: {formatAmount(balance)}</p>
      <TransactionList
        transactions={transactions}
        onRemove={removeTransaction}
      />
    </div>
  )
}

export default App
