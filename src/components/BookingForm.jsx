import React, { useState } from 'react'
import { useBookings } from '../store/BookingContext'
import { useAuth } from '../store/AuthContext'

export default function BookingForm({ space }) {
    const { addBooking } = useBookings()
    const { user } = useAuth()

    // controlled form
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [hours, setHours] = useState(1)
    const [success, setSuccess] = useState(null)
   
    // YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0]

    const handleSubmit = (e) => {
        e.preventDefault()
       
        // check if date/time is in the past
        const selectedDateTime = new Date(`${date}T${time}`)
        const now = new Date()
        if (selectedDateTime < now) {
            alert("You cannot book past dates or times!")
            return
        }

        const booking = {
            userId: user.id,
            spaceId: space.id,
            date,
            time,
            hours,
            amount: space.price * hours
        }

        addBooking(booking)
        setSuccess('Booking confirmed! Check your dashboard.')
        setDate('')
        setTime('')
        setHours(1)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block">
                <div className="text-lg text-gray-300 mt-9">Date</div>
                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full p-2 border rounded text-gray-500"
                    min={today} // disable past dates
                    required
                />
            </label>

            <label className="block">
                <div className="text-lg text-gray-300">Start time</div>
                <input
                    type="time"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full p-2 border rounded text-gray-500"
                    required
                />
            </label>

            <label className="block">
                <div className="text-lg text-gray-300">Hours</div>
                <input
                    type="number"
                    min={1}
                    max={8}
                    value={hours}
                    onChange={e => setHours(Number(e.target.value))}
                    className="w-full p-2 border rounded text-gray-500"
                />
            </label>

            <div className="flex justify-between items-center">
                <div className="mb-8">
                    <div className="text-base text-gray-300 mt-9">Total</div>
                    <div className="text-lg font-bold text-gray-300">P{space.price * hours}</div>
                </div>
                <button
                    type="submit"
                    className="mt-9 mb-8 px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600">Book</button>
            </div>

            {success && <div className="mt-8 text-blue-500 flex justify-center">{success}</div>}
        </form>
    )
}