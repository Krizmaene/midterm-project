import React from 'react'
import { Link } from 'react-router-dom'

export default function SpaceCard({ space }) {
    return (
        <div className="bg-gray-900 rounded-2xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105 p-4 border border-gray-100 flex flex-col h-[420px]">
            
            {/* content section */}
            <div className="flex-1">
                <img 
                    src={`${space.main_image}`} 
                    alt={space.name} 
                    className="h-40 w-full object-cover rounded-md" 
                />
                <h3 className="text-lg font-semibold mt-5 text-gray-100">{space.name}</h3>

                <div className="flex justify-between text-sm text-gray-300 mt-2">
                    <p>{space.location}</p>
                    <p>{space.hours}</p>
                </div>

                <p className="mt-2 text-gray-500 line-clamp-3">{space.description}</p>
            </div>
            
            {/* fixed footer section */}
            <div className="mt-4 flex justify-between items-center">
                <span className="font-bold text-amber-500">P{space.price}/hr</span>
                <Link to={`/space/${space.id}`} 
                    className="px-3 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition">View</Link>
            </div>
        </div>
    )
}