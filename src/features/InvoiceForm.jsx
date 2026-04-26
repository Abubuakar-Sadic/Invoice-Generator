import React, { useState, useEffect, useRef } from 'react'
import { useInvoices } from '../context/InvoiceContext'
import { validateForm, buildInvoice, invoiceToForm, emptyForm, formatCurrency } from '../utils/validators'

/* ── Icons ── */
function TrashIcon() {
  return (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="currentColor" aria-hidden="true">
      <path d="M11 3H9V2.3A1.3 1.3 0 007.7 1H5.3A1.3 1.3 0 004 2.3V3H2a1 1 0 000 2h.2l.7 8.8A1.3 1.3 0 004.2 15h4.6a1.3 1.3 0 001.3-1.2L10.8 5H11a1 1 0 000-2zM5.3 2.3a.3.3 0 01.3-.3h1.8a.3.3 0 01.3.3V3H5.3V2.3zm4.2 12.4a.3.3 0 01-.3.3H3.8a.3.3 0 01-.3-.27L2.8 5h7.4l-.7 9.7zM2 4h9a.25.25 0 010 .5H2A.25.25 0 012 4z" />
    </svg>
  )
}

/* ── Custom Date Picker ── */
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const MONTHS_FULL  = ['January','February','March','April','May','June','July','August','September','October','November','December']

function formatDisplayDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="2" width="14" height="13" rx="2" stroke="var(--purple)" strokeWidth="1.5" />
      <path d="M1 6h14" stroke="var(--purple)" strokeWidth="1.5" />
      <path d="M5 1v2M11 1v2" stroke="var(--purple)" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="4" y="9" width="2" height="2" rx="0.5" fill="var(--purple)" />
      <rect x="7" y="9" width="2" height="2" rx="0.5" fill="var(--purple)" />
      <rect x="10" y="9" width="2" height="2" rx="0.5" fill="var(--purple)" />
    </svg>
  )
}

function DatePicker({ value, onChange, disabled }) {
  const [open, setOpen] = useState(false)
  const [viewYear, setViewYear]   = useState(() => value ? new Date(value + 'T00:00:00').getFullYear() : new Date().getFullYear())
  const [viewMonth, setViewMonth] = useState(() => value ? new Date(value + 'T00:00:00').getMonth() : new Date().getMonth())
  const ref = useRef(null)

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  function getDays() {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay()
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
    const startOffset = (firstDay + 6) % 7 // Mon=0
    const cells = []
    for (let i = 0; i < startOffset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    // pad to complete last row
    while (cells.length % 7 !== 0) cells.push(null)
    return cells
  }

  function selectDay(day) {
    if (!day) return
    const m = String(viewMonth + 1).padStart(2, '0')
    const d = String(day).padStart(2, '0')
    onChange(`${viewYear}-${m}-${d}`)
    setOpen(false)
  }

  const selectedDate = value ? new Date(value + 'T00:00:00') : null
  const isSelected = day =>
    selectedDate &&
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === viewMonth &&
    selectedDate.getFullYear() === viewYear

  return (
    <div className="datepicker" ref={ref}>
      <button
        type="button"
        className={`datepicker__trigger${disabled ? ' datepicker__trigger--disabled' : ''}`}
        onClick={() => !disabled && setOpen(o => !o)}
        aria-label="Select invoice date"
        aria-expanded={open}
        disabled={disabled}
      >
        <span>{value ? formatDisplayDate(value) : 'Select date'}</span>
        <CalendarIcon />
      </button>

      {open && (
        <div className="datepicker__calendar" role="dialog" aria-label="Date picker">
          <div className="datepicker__header">
            <button type="button" className="datepicker__nav" onClick={prevMonth} aria-label="Previous month">
              <svg width="7" height="10" viewBox="0 0 7 10" fill="none"><path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <span className="datepicker__month-label">{MONTHS_FULL[viewMonth]} {viewYear}</span>
            <button type="button" className="datepicker__nav" onClick={nextMonth} aria-label="Next month">
              <svg width="7" height="10" viewBox="0 0 7 10" fill="none"><path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
          <div className="datepicker__grid" role="grid">
            {getDays().map((day, i) => (
              <button
                key={i} type="button"
                className={`datepicker__day${day === null ? ' datepicker__day--empty' : ''}${isSelected(day) ? ' datepicker__day--selected' : ''}`}
                onClick={() => selectDay(day)}
                disabled={day === null}
                aria-label={day ? `${day} ${MONTHS_FULL[viewMonth]} ${viewYear}` : undefined}
                tabIndex={day === null ? -1 : 0}
              >
                {day || ''}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Custom Payment Terms Dropdown ── */
const TERMS_OPTIONS = [
  { value: '1',  label: 'Net 1 Day' },
  { value: '7',  label: 'Net 7 Days' },
  { value: '14', label: 'Net 14 Days' },
  { value: '30', label: 'Net 30 Days' },
]

function TermsSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const selected = TERMS_OPTIONS.find(o => o.value === value)

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [])

  return (
    <div className="terms-select" ref={ref}>
      <button
        type="button"
        className="terms-select__trigger"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select payment terms"
      >
        <span>{selected?.label}</span>
        <svg width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true"
          style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>
          <path d="M1 1l4.5 4.5L10 1" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="terms-select__dropdown" role="listbox" aria-label="Payment terms">
          {TERMS_OPTIONS.map(opt => (
            <button
              key={opt.value} type="button"
              className={`terms-select__option${opt.value === value ? ' terms-select__option--selected' : ''}`}
              role="option" aria-selected={opt.value === value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── FormField wrapper ── */
function FormField({ label, id, error, disabled, children }) {
  return (
    <div className="form-field">
      <div className="form-field__header">
        <label
          className={`form-field__label${error ? ' form-field__label--err' : ''}${disabled ? ' form-field__label--disabled' : ''}`}
          htmlFor={id}
        >
          {label}
        </label>
        {error && <span className="form-field__error" aria-live="polite">{error}</span>}
      </div>
      {children}
    </div>
  )
}

/* InvoiceForm — main component */
export default function InvoiceForm({ invoiceId, onClose }) {
  const { getInvoice, addInvoice, updateInvoice } = useInvoices()
  const editInvoice = invoiceId ? getInvoice(invoiceId) : null
  const isEdit = !!editInvoice

  const [form, setForm] = useState(() => isEdit ? invoiceToForm(editInvoice) : emptyForm())
  const [errors, setErrors] = useState({})
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false)
  const firstInputRef = useRef(null)
  const drawerRef = useRef(null)

  useEffect(() => { firstInputRef.current?.focus() }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  useEffect(() => {
    if (hasTriedSubmit) setErrors(validateForm(form))
  }, [form, hasTriedSubmit])

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  function setItemField(i, k, v) {
    setForm(p => {
      const items = [...p.items]
      items[i] = { ...items[i], [k]: v }
      items[i].total = Number(k === 'quantity' ? v : items[i].quantity) * Number(k === 'price' ? v : items[i].price)
      return { ...p, items }
    })
  }

  const addItem = () => setForm(p => ({ ...p, items: [...p.items, { _id: Math.random(), name: '', quantity: 1, price: 0, total: 0 }] }))
  const rmItem = i => setForm(p => ({ ...p, items: p.items.filter((_, x) => x !== i) }))

  function handleSave(status) {
    if (status !== 'draft') {
      const errs = validateForm(form)
      setHasTriedSubmit(true)
      if (Object.keys(errs).length > 0) {
        setErrors(errs)
        drawerRef.current?.querySelector('[data-err]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        return
      }
    }
    const invoice = buildInvoice(form, editInvoice?.id, status)
    isEdit ? updateInvoice(invoice) : addInvoice(invoice)
    onClose()
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} aria-hidden="true" />
      <div
        ref={drawerRef}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={isEdit ? `Edit Invoice #${editInvoice.id}` : 'New Invoice'}
      >
        <div className="drawer__scroll">
          <h2 className="drawer__heading">
            {isEdit
              ? <>Edit <span className="drawer__heading-hash">#</span>{editInvoice.id}</>
              : 'New Invoice'}
          </h2>

          {/* ── Bill From ── */}
          <p className="drawer__section-title">Bill From</p>

          <FormField label="Street Address" id="senderStreet" error={errors.senderStreet}>
            <input id="senderStreet" ref={firstInputRef}
              className={`form-input${errors.senderStreet ? ' form-input--err' : ''}`}
              value={form.senderStreet} onChange={e => set('senderStreet', e.target.value)}
              data-err={errors.senderStreet || undefined} />
          </FormField>

          <div className="form-row-3">
            <FormField label="City" id="senderCity" error={errors.senderCity}>
              <input id="senderCity" className={`form-input${errors.senderCity ? ' form-input--err' : ''}`}
                value={form.senderCity} onChange={e => set('senderCity', e.target.value)} />
            </FormField>
            <FormField label="Post Code" id="senderPostCode" error={errors.senderPostCode}>
              <input id="senderPostCode" className={`form-input${errors.senderPostCode ? ' form-input--err' : ''}`}
                value={form.senderPostCode} onChange={e => set('senderPostCode', e.target.value)} />
            </FormField>
            <FormField label="Country" id="senderCountry" error={errors.senderCountry}>
              <input id="senderCountry" className={`form-input${errors.senderCountry ? ' form-input--err' : ''}`}
                value={form.senderCountry} onChange={e => set('senderCountry', e.target.value)} />
            </FormField>
          </div>

          {/* ── Bill To ── */}
          <p className="drawer__section-title">Bill To</p>

          <FormField label="Client's Name" id="clientName" error={errors.clientName}>
            <input id="clientName" className={`form-input${errors.clientName ? ' form-input--err' : ''}`}
              value={form.clientName} onChange={e => set('clientName', e.target.value)}
              data-err={errors.clientName || undefined} />
          </FormField>

          <FormField label="Client's Email" id="clientEmail" error={errors.clientEmail}>
            <input id="clientEmail" type="email" className={`form-input${errors.clientEmail ? ' form-input--err' : ''}`}
              value={form.clientEmail} placeholder="e.g. email@example.com"
              onChange={e => set('clientEmail', e.target.value)}
              data-err={errors.clientEmail || undefined} />
          </FormField>

          <FormField label="Street Address" id="clientStreet" error={errors.clientStreet}>
            <input id="clientStreet" className={`form-input${errors.clientStreet ? ' form-input--err' : ''}`}
              value={form.clientStreet} onChange={e => set('clientStreet', e.target.value)} />
          </FormField>

          <div className="form-row-3">
            <FormField label="City" id="clientCity" error={errors.clientCity}>
              <input id="clientCity" className={`form-input${errors.clientCity ? ' form-input--err' : ''}`}
                value={form.clientCity} onChange={e => set('clientCity', e.target.value)} />
            </FormField>
            <FormField label="Post Code" id="clientPostCode" error={errors.clientPostCode}>
              <input id="clientPostCode" className={`form-input${errors.clientPostCode ? ' form-input--err' : ''}`}
                value={form.clientPostCode} onChange={e => set('clientPostCode', e.target.value)} />
            </FormField>
            <FormField label="Country" id="clientCountry" error={errors.clientCountry}>
              <input id="clientCountry" className={`form-input${errors.clientCountry ? ' form-input--err' : ''}`}
                value={form.clientCountry} onChange={e => set('clientCountry', e.target.value)} />
            </FormField>
          </div>

          {/* Date & Terms */}
          <div className="form-row-2">
            <FormField label="Invoice Date" id="invoiceDate" disabled={isEdit}>
              <DatePicker value={form.invoiceDate} onChange={v => set('invoiceDate', v)} disabled={isEdit} />
            </FormField>
            <FormField label="Payment Terms" id="paymentTerms">
              <TermsSelect value={form.paymentTerms} onChange={v => set('paymentTerms', v)} />
            </FormField>
          </div>

          <FormField label="Project Description" id="description" error={errors.description}>
            <input id="description" className={`form-input${errors.description ? ' form-input--err' : ''}`}
              value={form.description} placeholder="e.g. Graphic Design Service"
              onChange={e => set('description', e.target.value)}
              data-err={errors.description || undefined} />
          </FormField>

          {/* ── Item List ── */}
          <p className="item-list__title">Item List</p>

          {form.items.length > 0 && (
            <div className="item-list__header" aria-hidden="true">
              <span>Item Name</span><span>Qty.</span><span>Price</span><span>Total</span><span />
            </div>
          )}

          {form.items.map((item, i) => (
            <div key={item._id} className="item-list__row">
              <input
                className={`form-input${errors[`item_name_${i}`] ? ' form-input--err' : ''}`}
                value={item.name} onChange={e => setItemField(i, 'name', e.target.value)}
                aria-label={`Item ${i + 1} name`} data-err={errors[`item_name_${i}`] || undefined}
              />
              <input type="number" min="1"
                className={`form-input${errors[`item_qty_${i}`] ? ' form-input--err' : ''}`}
                value={item.quantity} onChange={e => setItemField(i, 'quantity', e.target.value)}
                aria-label={`Item ${i + 1} quantity`}
              />
              <input type="number" min="0" step="0.01"
                className={`form-input${errors[`item_price_${i}`] ? ' form-input--err' : ''}`}
                value={item.price} onChange={e => setItemField(i, 'price', e.target.value)}
                aria-label={`Item ${i + 1} price`}
              />
              <span className="item-list__row-total">
                {formatCurrency(Number(item.quantity) * Number(item.price))}
              </span>
              <button type="button" className="item-list__trash" onClick={() => rmItem(i)} aria-label={`Remove item ${i + 1}`}>
                <TrashIcon />
              </button>
            </div>
          ))}

          {errors.items && (
            <p className="form-field__error" style={{ marginTop: 8 }} data-err role="alert">{errors.items}</p>
          )}

          <button type="button" className="btn-add-item" onClick={addItem}>+ Add New Item</button>

          {/* Error summary — matches Figma */}
          {hasErrors && hasTriedSubmit && (
            <div className="form-err-summary" role="alert">
              {Object.keys(errors).filter(k => k !== 'items').length > 0 && <p>- All fields must be added</p>}
              {errors.items && <p>- {errors.items}</p>}
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="drawer__footer">
          {isEdit ? (
            <>
              <button type="button" className="btn-discard" onClick={onClose}>Cancel</button>
              <div className="drawer__footer-right">
                <button type="button" className="btn-save"
                  onClick={() => handleSave(editInvoice.status === 'draft' ? 'draft' : editInvoice.status)}>
                  Save Changes
                </button>
              </div>
            </>
          ) : (
            <>
              <button type="button" className="btn-discard" onClick={onClose}>Discard</button>
              <div className="drawer__footer-right">
                <button type="button" className="btn-draft" onClick={() => handleSave('draft')}>Save as Draft</button>
                <button type="button" className="btn-save" onClick={() => handleSave('pending')}>Save &amp; Send</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
