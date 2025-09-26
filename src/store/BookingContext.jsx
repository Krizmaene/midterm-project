import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { v4 as uuidv4 } from 'uuid'
import { useAuth } from './AuthContext'
// import { set } from 'react-hook-form'

const BookingContext = createContext()

export function BookingProvider({ children}) {
    // store all bookings in localStorage
    const [bookings, setBookings] = useLocalStorage('studysph_bookings', [])
    const { user } = useAuth()

    const addBooking = (bookingData) => {
        const booking = { id: uuidv4(), createAt: Date.now(), ...bookingData}
        setBookings(prev => [...prev, booking])
        return booking
    }

    const cancelBooking = (bookingId) => {
        setBookings(prev => prev.filter(b => b.id !== bookingId))
    }

    const getUserBookings = (userId) => bookings.filter(b => b.userId === userId)

    return (
        <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, getUserBookings }}>
            {children}
        </BookingContext.Provider>
    )
}

export function useBookings() {
    return useContext(BookingContext)
}