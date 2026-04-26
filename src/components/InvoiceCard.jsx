import React from 'react'
import StatusBadge from './StatusBadge'
import { formatDate, formatCurrency } from '../utils/validators'

function ArrowRightIcon() {
  return (
    <svg width="7" height="10" viewBox="0 0 7 10" fill="none" aria-hidden="true">
      <path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function InvoiceCard({ invoice, onClick }) {
  return (
    <li className="invoice-card" role="listitem">
      <button
        className="invoice-card__btn"
        onClick={onClick}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } }}
        aria-label={`View invoice ${invoice.id} for ${invoice.clientName}, ${formatCurrency(invoice.total)}, status: ${invoice.status}`}
      >
        <span className="invoice-card__id">
          <span className="invoice-card__hash">#</span>{invoice.id}
        </span>
        <span className="invoice-card__due">Due {formatDate(invoice.paymentDue)}</span>
        <span className="invoice-card__client">{invoice.clientName}</span>
        <span className="invoice-card__amount">{formatCurrency(invoice.total)}</span>
        <span className="invoice-card__badge"><StatusBadge status={invoice.status} /></span>
        <span className="invoice-card__arrow"><ArrowRightIcon /></span>
      </button>
    </li>
  )
}
