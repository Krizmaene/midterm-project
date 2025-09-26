import React from 'react'

export default function SearchBar({ value, onChange }) {
    return (
        <div className="mb-6 w-full max-w-2xl">
            <input 
                type="text" 
                value={value} 
                onChange={e => onChange(e.target.value)}
                placeholder="Search by name or location..." 
                className="w-full p-2 border rounded-lg shadow-lg bg-white/50 placeholder-gray-800 text-gray-900"
            />
        </div>
    )
}