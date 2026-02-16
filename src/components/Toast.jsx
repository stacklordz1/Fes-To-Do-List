import { AlertCircle, Check, X } from 'lucide-react'
import React from 'react'

const Toast = ({ toasts, removeToast }) => {
    return (
        <div className='fixed top-4 right-4 space-y-2 z-50'>
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className='flex items-center gap-2 p-3 rounded-lg bg-amber-700 text-white shadow-md'
                >
                    <div>
                        {t.type === 'success' && <Check />}
                        {t.type === 'error' && <AlertCircle />}
                        {t.type === 'info' && <AlertCircle />}
                    </div>
                    <span className='flex-1'>{t.message}</span>
                    <button onClick={() => removeToast(t.id)}>
                        <X />
                    </button>
                </div>
            ))}
        </div>
    )
}

export default Toast
