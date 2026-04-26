import React, { useEffect, useRef } from 'react'

export default function Modal({ invoiceId, onCancel, onConfirm }) {
  const cancelRef = useRef(null)
  const confirmRef = useRef(null)

  useEffect(() => { cancelRef.current?.focus() }, [])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') { onCancel(); return }
      if (e.key === 'Tab') {
        const focusable = [cancelRef.current, confirmRef.current].filter(Boolean)
        const first = focusable[0]; const last = focusable[focusable.length - 1]
        if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus() } }
        else { if (document.activeElement === last) { e.preventDefault(); first.focus() } }
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onCancel])

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-desc">
      <div className="modal">
        <h2 id="modal-title" className="modal__title">Confirm Deletion</h2>
        <p id="modal-desc" className="modal__body">
          Are you sure you want to delete invoice #{invoiceId}? This action cannot be undone.
        </p>
        <div className="modal__actions">
          <button ref={cancelRef} className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button ref={confirmRef} className="btn-delete" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  )
}
