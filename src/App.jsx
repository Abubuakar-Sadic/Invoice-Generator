import React, { useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import InvoiceList from './pages/InvoiceList'
import InvoiceDetail from './pages/InvoiceDetail'
import InvoiceForm from './features/InvoiceForm'

function Logo() {
  return (
    <svg width="40" height="38" viewBox="0 0 40 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.6942 0L20 18.7078L29.3058 4.74611e-08C35.6645 3.34856 40 10.0219 40 17.7078C40 28.7535 31.0457 37.7078 20 37.7078C8.9543 37.7078 0 28.7535 0 17.7078C0 10.0219 4.33546 3.34856 10.6942 0Z" fill="white"/>
</svg>

  )
}

function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main navigation">
      <div className="sidebar__logo" aria-label="Invoice App"><Logo /></div>
      <div className="sidebar__bottom">
        <ThemeToggle />
        <div className="sidebar__divider" aria-hidden="true" />
        <div className="sidebar__avatar" role="img" aria-label="User avatar"><img src="Oval.png" alt="" srcset="" /></div>
      </div>
    </nav>
  )
}

export default function App() {
  const [view, setView]         = useState('list')
  const [selectedId, setSelectedId] = useState(null)
  const [formMode, setFormMode] = useState(null) // null | 'new' | invoiceId

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main" id="main-content">
        {view === 'list' && (
          <InvoiceList
            onSelectInvoice={id => { setSelectedId(id); setView('detail') }}
            onNewInvoice={() => setFormMode('new')}
          />
        )}
        {view === 'detail' && selectedId && (
          <InvoiceDetail
            invoiceId={selectedId}
            onBack={() => { setView('list'); setSelectedId(null) }}
            onEdit={id => setFormMode(id)}
          />
        )}
      </main>
      {formMode !== null && (
        <InvoiceForm
          invoiceId={formMode === 'new' ? null : formMode}
          onClose={() => setFormMode(null)}
        />
      )}
    </div>
  )
}
