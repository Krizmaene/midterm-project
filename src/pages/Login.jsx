import React, { useState } from 'react'
import { useAuth } from '../store/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const [username, setUsername] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!username) return
        login(username)
        navigate('/')
    }

    return (
        <div className="min-h-screen flex items-start justify-center bg-amber-100 mt-9">
            <div className="max-w-md w-full bg-gray-900 p-6 rounded-2xl shadow">
                <h2 className="text-2xl text-gray-100 font-bold mb-4 text-center">Login</h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input 
                        type="text" 
                        placeholder="Enter your name" 
                        value={username}
                        onChange={e=>setUsername(e.target.value)} 
                        className="w-full p-2 border rounded-lg text-gray-900 mt-4 bg-gray-300 placeholder-gray-500" 
                    />

                    <div className="flex justify-center mt-4">
                        <button className="py-2 px-8 bg-amber-500 hover:bg-amber-600 text-gray-100 rounded-lg transition">Login</button>
                    </div>
                </form>
            </div>
        </div>
    )
}