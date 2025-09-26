import React, { useEffect, useState } from 'react'
import spacesData from '../data/spaces.json'
import SearchBar from '../components/SearchBar'
import SpaceCard from '../components/SpaceCard'

export default function Home() {
    const [query, setQuery] = useState("")
    const [spaces, setSpaces] = useState([])
    const [bgIndex, setBgIndex] = useState(0)

    useEffect(() => {
        setSpaces(spacesData)
    }, [])

    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % spacesData.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const filtered = spaces.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || 
    s.location.toLowerCase().includes(query.toLowerCase()))

    return (
        <div>
            {/* hero section */}
            <div className="relative h-40 sm:h-80 lg:h-96 flex items-center justify-center text-center rounded border"
                style={{
                    backgroundImage: `url(/${spacesData[bgIndex].main_image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: 'background-image 1s ease-in-out',
                }}>

                {/* overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* title */}
                <div className="relative z-10 flex flex-col items-center w-full max-w-2xl space-y-6">
                    <h1 className="relative text-3xl sm:text-4xl lg:text-6xl font-bold text-white z-10 drop-shadow-2xl">Find a Study Space</h1>
                    <SearchBar value={query} onChange={setQuery} />
                </div>
            </div>

            {/* cards */}
            <div className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((space) => (
                        <SpaceCard key={space.id} space={space} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p className="mt-6 text-gray-600">No spaces found for "{query}".</p>
                )}
            </div>
        </div>
    )
}