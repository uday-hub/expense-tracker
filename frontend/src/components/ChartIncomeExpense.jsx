import React from 'react'
import { PieChart, Pie, Tooltip, Legend, Cell } from 'recharts'

export default function ChartIncomeExpense({ transactions }) {
  const sum = (type) =>
    transactions
      .filter((t) => t.type === type)
      .reduce((s, t) => s + Number(t.amount), 0)

  const data = [
    { name: 'Income', value: sum('income') },
    { name: 'Expense', value: sum('expense') },
  ]

  const COLORS = ['#22c55e', '#ef4444'];

  return (
    <div>
      <h3 className="font-semibold mb-4 text-center">Income VS Expense</h3>
      <PieChart width={300} height={250}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="40%"
          outerRadius={80}
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]}/>
          ))}
        </Pie>
        <Tooltip />
        <Legend 
         verticalAlign="top"
          height={36}
          wrapperStyle={{ top: 240 }}
        />
      </PieChart>
    </div>
  )
}
