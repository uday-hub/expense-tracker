import React from 'react'

export default function Layout({ children }){
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow p-4 ">
        {/* <div className=" text-center font-bold">Expense Tracker Application</div> */}
      <h1 className="text-2xl font-bold text-center">Expense Tracker Application</h1>

      </nav>
      <main className="py-6">{children}</main>
    </div>
  )
}
