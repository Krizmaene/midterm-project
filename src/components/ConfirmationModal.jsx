import React from 'react'

export default function ConfirmationModal({ title, message, onConfirm, onClose }) {
    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-amber-100 rounded-xl shadow max-w-lg w-full">
                <div className="p-4">
                    <h3 className="text-2xl font-bold text-gray-900 flex justify-center">{title}</h3>
                    <p className="mt-2 text-sm text-gray-900">{message}</p>
                    <div className="mt-4 flex justify-end gap-2">
                        <button 
                            onClick={onClose}
                            className="px-3 py-1 border rounded-lg">No</button>
                        <button
                            onClick={() => { onConfirm(); }}
                            className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-gray-100 rounded-lg">Yes, cancel</button>
                    </div>
                </div>
            </div>
        </div>
        
    )
}