import React, { useState } from 'react'
import { useInvoices } from '../context/InvoiceContext'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import { formatDate, formatCurrency } from '../utils/validators'

function ArrowLeftIcon() {
  return (
    <svg width="7" height="10" viewBox="0 0 7 10" fill="none" aria-hidden="true">
      <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function InvoiceDetail({ invoiceId, onBack, onEdit }) {
  const { getInvoice, deleteInvoice, markAsPaid } = useInvoices()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const invoice = getInvoice(invoiceId)

  if (!invoice) {
    return (
      <div>
        <button className="detail-page__back" onClick={onBack}><ArrowLeftIcon /><span>Go back</span></button>
        <p style={{ color: 'var(--text-muted)' }}>Invoice not found.</p>
      </div>
    )
  }

  function handleDelete() { deleteInvoice(invoiceId); setShowDeleteModal(false); onBack() }

  return (
    <div>
      <button className="detail-page__back" onClick={onBack} aria-label="Go back to invoice list">
        <ArrowLeftIcon /><span>Go back</span>
      </button>

      {/* Status bar */}
      <div className="detail-page__status-bar">
        <span className="detail-page__status-label">Status</span>
        <StatusBadge status={invoice.status} />
        <div className="detail-page__status-actions">
          <button className="btn-edit" onClick={() => onEdit(invoice.id)} aria-label={`Edit invoice ${invoice.id}`}>Edit</button>
          <button className="btn-delete" onClick={() => setShowDeleteModal(true)} aria-label={`Delete invoice ${invoice.id}`}>Delete</button>
          {invoice.status === 'pending' && (
            <button className="btn-mark-paid" onClick={() => markAsPaid(invoice.id)} aria-label={`Mark invoice ${invoice.id} as paid`}>
              Mark as Paid
            </button>
          )}
        </div>
      </div>

      {/* Invoice card */}
      <div className="detail-card">
        <div className="detail-card__header">
          <div>
            <p className="detail-card__id"><span className="detail-card__hash">#</span>{invoice.id}</p>
            <p className="detail-card__desc">{invoice.description}</p>
          </div>
          <address className="detail-card__sender-addr">
            {invoice.senderAddress.street}<br />
            {invoice.senderAddress.city}<br />
            {invoice.senderAddress.postCode}<br />
            {invoice.senderAddress.country}
          </address>
        </div>

        <div className="detail-card__meta">
          <div>
            <p className="detail-card__meta-label">Invoice Date</p>
            <p className="detail-card__meta-value">{formatDate(invoice.createdAt)}</p>
            <p className="detail-card__meta-label" style={{ marginTop: 28 }}>Payment Due</p>
            <p className="detail-card__meta-value">{formatDate(invoice.paymentDue)}</p>
          </div>
          <div>
            <p className="detail-card__meta-label">Bill To</p>
            <p className="detail-card__meta-value">{invoice.clientName}</p>
            <address className="detail-card__client-addr">
              {invoice.clientAddress.street && <>{invoice.clientAddress.street}<br /></>}
              {invoice.clientAddress.city && <>{invoice.clientAddress.city}<br /></>}
              {invoice.clientAddress.postCode && <>{invoice.clientAddress.postCode}<br /></>}
              {invoice.clientAddress.country}
            </address>
          </div>
          <div>
            <p className="detail-card__meta-label">Sent to</p>
            <p className="detail-card__meta-value" style={{ fontSize: 14, letterSpacing: '-0.1px' }}>
              {invoice.clientEmail}
            </p>
          </div>
        </div>

        <div className="items-table">
          <div className="items-table__head">
            <span>Item Name</span>
            <span style={{ textAlign: 'right' }}>QTY.</span>
            <span style={{ textAlign: 'right' }}>Price</span>
            <span style={{ textAlign: 'right' }}>Total</span>
          </div>
          <div className="items-table__body">
            {invoice.items.map((item, i) => (
              <div key={i} className="items-table__row">
                <span className="items-table__name">{item.name}</span>
                <span className="items-table__muted">{item.quantity}</span>
                <span className="items-table__muted">{formatCurrency(item.price)}</span>
                <span className="items-table__total">{formatCurrency(item.total)}</span>
              </div>
            ))}
          </div>
          <div className="items-table__total-bar">
            <span className="items-table__total-label">Amount Due</span>
            <span className="items-table__total-amount">{formatCurrency(invoice.total)}</span>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <Modal
          invoiceId={invoice.id}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
