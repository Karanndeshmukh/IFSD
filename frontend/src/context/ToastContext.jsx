import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', timeout = 4000) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    if (timeout) {
      setTimeout(() => {
        setToasts((t) => t.filter(x => x.id !== id))
      }, timeout)
    }
    return id
  }, [])

  const removeToast = (id) => setToasts((t) => t.filter(x => x.id !== id))

  // expose a small global helper so non-hook code can add toasts (used in a couple places)
  // register global helpers
  if (typeof window !== 'undefined') {
    window.__addToast = (message, type = 'info') => addToast(message, type)
    window.__registerAddToast = (fn) => { window.__registerAddToast = fn }
  }

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)

export default ToastContext
