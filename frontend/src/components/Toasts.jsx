import React from 'react'
import { useToast } from '../context/ToastContext'

const Toasts = () => {
  const { toasts, removeToast } = useToast()

  return (
    <div className="toasts-root">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`} onClick={() => removeToast(t.id)}>
          {t.message}
        </div>
      ))}
    </div>
  )
}

export default Toasts
