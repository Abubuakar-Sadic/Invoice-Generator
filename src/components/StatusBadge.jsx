import React from 'react'

export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge--${status}`} aria-label={`Status: ${status}`}>
      <span className="badge__dot" aria-hidden="true" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}
