import React, { useState } from 'react'
import { useBookings } from '../store/BookingContext'
import { useAuth } from '../store/AuthContext'
import spacesData from '../data/spaces.json'
import ConfirmationModal from '../components/ConfirmationModal'

export default function Dashboard() {
    const { getUserBookings, cancelBooking } = useBookings()
    const { user } = useAuth()
    const [toCancel, setToCancel] = useState(null)

    const bookings = getUserBookings(user.id)

    const confirmCancel = (bookingId) => {
        cancelBooking(bookingId)
        setToCancel(null)
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 mt-4 flex justify-center items-center text-gray-900">My Bookings</h1>
            {bookings.length === 0 && (
                <div className="flex justify-center items-center h-40">
                    <p className="text-gray-500 text-lg">You have no bookings yet.</p>
                </div>        
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookings.map(b => {
                    const space = spacesData.find(s => s.id === b.spaceId)
                    return (
                        <div key={b.id} className="bg-gray-900 p-4 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 hover:scale-105 border border-gray-700 flex flex-col justify-between">
                            <div>
                                <div className="font-semibold text-xl text-gray-100">{space?.name || b.spaceId}</div>
                                <div className="text-sm text-gray-300 mt-2">{b.date} • {b.time} • {b.hours} hr(s)</div>

                                <div className="mt-4 flex justify-between items-center">
                                    <div className="text-lg text-gray-300 mt-2">Amount: P{b.amount}</div>
                                    <button onClick={() => setToCancel(b)} 
                                        className="px-3 py-1 text-gray-100 rounded-lg bg-amber-500 hover:bg-amber-600">Cancel</button>
                                </div>    
                                
                            </div>
                        </div>
                    )
                })}
            </div>

            {toCancel && (
                <ConfirmationModal 
                title="Cancel booking" 
                message={
                <span>Are you sure you want to cancel your booking at{" "} 
                <strong>{spacesData.find(s => s.id === toCancel.spaceId)?.name || "this place"}</strong>{" "} 
                on {toCancel.date} at {toCancel.time}?</span>} 
                onConfirm={() => confirmCancel(toCancel.id)} 
                onClose={() => setToCancel(null)}/>
            )}
        </div>
    )
}