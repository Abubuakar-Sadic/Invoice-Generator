import React, { useState, useRef, useEffect } from 'react'

const STATUS_OPTIONS = ['draft', 'pending', 'paid']

export default function FilterBar({ filters, onToggle }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const h = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [])

  return (
    <div className="filter-bar" ref={wrapRef}>
      <button
        className="filter-bar__trigger"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Filter invoices by status"
      >
        <span className="filter-bar__trigger-text">Filter by status</span>
        <svg
          width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true"
          style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}
        >
          <path d="M1 1l4.5 4.5L10 1" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="filter-bar__dropdown" role="listbox" aria-multiselectable="true" aria-label="Status filter options">
          {STATUS_OPTIONS.map(status => {
            const checked = filters.includes(status)
            return (
              <label key={status} className="filter-bar__option" role="option" aria-selected={checked}>
                <input
                  type="checkbox"
                  className="filter-bar__hidden-input"
                  checked={checked}
                  onChange={() => onToggle(status)}
                  aria-label={`Filter by ${status}`}
                />
                <span className={`filter-bar__checkbox${checked ? ' filter-bar__checkbox--checked' : ''}`} aria-hidden="true">
                  {checked && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="filter-bar__opt-label">
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}
