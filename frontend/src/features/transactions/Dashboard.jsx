import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getTransactions } from './transactionsSlice'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'
import ChartIncomeExpense from '../../components/ChartIncomeExpense'

export default function Dashboard(){
  const dispatch = useDispatch()
  const { items, loading } = useSelector(s => s.transactions)
  const [filters, setFilters] = useState({})

  useEffect(()=>{ dispatch(getTransactions(filters)) }, [dispatch, filters])

  return (
    <div className="max-w-5xl mx-auto p-4">
      {/* <h1 className="text-2xl font-bold mb-4">Expense Tracker</h1> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <TransactionForm onAdded={()=> dispatch(getTransactions(filters))} />
          <TransactionList items={items} loading={loading} onRefresh={()=> dispatch(getTransactions(filters))} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <ChartIncomeExpense transactions={items} />
        </div>
      </div>
    </div>
  )
}
