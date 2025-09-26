import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import spacesData from '../data/spaces.json'
import BookingForm from '../components/BookingForm'
import { useAuth } from '../store/AuthContext'

export default function SpacesDetail() {
    const { spaceId } = useParams()
    const [space, setSpace] = useState(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const { user } = useAuth()

    useEffect(() => {
        const found = spacesData.find(s => String(s.id) === String(spaceId))
        if (found) {
            setSpace(found)
            setCurrentIndex(0)
        }
    }, [spaceId])

    if (!space) return <p>Space not found.</p>

    const allImages = [space.main_image, ...space.images]
    
    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % allImages.length)
    }

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-gray-900 p-6 rounded-lg shadow">
                
                {/* slideshow main image */}
                <div className="relative">
                    <img 
                        src={`/${allImages[currentIndex]}`} 
                        alt={space.name} 
                        className="w-full h-64 object-cover rounded" 
                    />

                    {/* prev or next buttons */}
                    <button onClick={prevImage} 
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white px-2 py-1 rounded">
                        ‹
                    </button>
                    <button onClick={nextImage} 
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white px-2 py-1 rounded">
                        ›
                    </button>
                </div>

                {/* thumbnails */}
                <div className="flex gap-3 mt-3">
                    {allImages.map((img, index) => (
                        <img key={img} src={`/${img}`} alt={`${space.name} thumbnail`}
                        className={`w-20 h-20 object-cover rounded border cursor-pointer ${
                            index === currentIndex ? "ring-2 ring-blue-500" : ""
                        }`}
                        onClick={() => setCurrentIndex(index)} />
                    ))}
                </div>

                {/* info */ }
                <h2 className="text-2xl font-bold mt-4 text-gray-100">{space.name}</h2>
                <p className="text-gray-300 mt-2">{space.location} • {space.hours}</p>
                <p className="text-gray-500 mt-2">{space.description}</p>
                
                <div className="mt-4">
                    <h4 className="font-semibold text-gray-300">Amenities</h4>
                    <ul className="list-disc list-inside text-gray-500">
                        {space.amenities.map((a) => (<li key={a}>{a}</li>))}
                    </ul>
                </div>
            </div>

            <aside className="bg-gray-900 p-6 rounded-lg shadow">
                <div className="mb-4">
                    <div className="text-lg font-semibold text-gray-100">P{space.price}/hr</div>
                    <div className="text-sm text-gray-500">Amenities slots depend on the day — simulated.</div>
                </div>

                {user ? (
                    <BookingForm space={space} />
                ) : (
                    <div className="mt-8 text-sm text-gray-500 flex justify-center">Please log in to make a booking.</div>
                )}
            </aside>
        </div>
    )
}