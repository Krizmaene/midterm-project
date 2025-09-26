import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'

export default function Header() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    return (
        <header className="bg-gray-900 shadow h-20 flex items-center fixed top-0 left-0 w-full z-50">
            <div className="container mx-auto px-6 flex justify-between items-center">

                {/* name */}
                <Link to="/" className="text-3xl font-bold text-gray-100">StudySpot PH</Link>

                {/* nav links */}
                <nav className="flex items-center gap-6">
                    {user && <span className="font-medium text-gray-100">Hi, {user.name}!</span>}
                    <Link to="/" className="hover:text-yellow-400 font-medium text-gray-100">Home</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard/my-bookings" className="hover:text-yellow-400 font-medium text-gray-100">My Bookings</Link>
                            <button onClick={() => { logout(); navigate('/') }} 
                                className="px-4 py-2 bg-amber-500 text-gray-100 rounded-lg hover:bg-amber-600 transition">Logout</button>                        
                        </>
                    ) : (
                        <Link to="/login" className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition">Login</Link>
                    )}
                </nav>
            </div>
        </header>
    )
}