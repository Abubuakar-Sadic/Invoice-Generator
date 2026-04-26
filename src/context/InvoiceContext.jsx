import React, { createContext, useContext, useState, useEffect } from 'react'
import { loadInvoices, saveInvoices } from '../utils/storage'

const InvoiceContext = createContext(null)

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(() => loadInvoices())

  useEffect(() => { saveInvoices(invoices) }, [invoices])

  const addInvoice    = inv => setInvoices(p => [inv, ...p])
  const updateInvoice = inv => setInvoices(p => p.map(i => i.id === inv.id ? inv : i))
  const deleteInvoice = id  => setInvoices(p => p.filter(i => i.id !== id))
  const markAsPaid    = id  => setInvoices(p => p.map(i => i.id === id ? { ...i, status: 'paid' } : i))
  const getInvoice    = id  => invoices.find(i => i.id === id) ?? null

  return (
    <InvoiceContext.Provider value={{ invoices, addInvoice, updateInvoice, deleteInvoice, markAsPaid, getInvoice }}>
      {children}
    </InvoiceContext.Provider>
  )
}

export function useInvoices() {
  const ctx = useContext(InvoiceContext)
  if (!ctx) throw new Error('useInvoices must be used inside InvoiceProvider')
  return ctx
}
