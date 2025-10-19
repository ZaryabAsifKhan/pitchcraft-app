import React from 'react';
import { FaTag, FaBullseye, FaRocket, FaLightbulb, FaUserTie } from 'react-icons/fa';

const PitchCard = ({ data }) => {
    
    if (!data) return null;

    return (
        <div className="mt-10 p-8 bg-white shadow-2xl rounded-2xl border-t-8 border-blue-600">
            <header className="flex items-center space-x-4 mb-6 pb-4 border-b">
                <FaRocket className="text-blue-600 text-4xl" />
                <h2 className="text-3xl font-extrabold text-gray-900">
                    {data.startupName || 'Untitled Startup'}
                </h2>
                {data.logoUrl && (
                    <img src={data.logoUrl} alt="Logo Concept" className="h-10 w-10 object-contain rounded-full ml-auto border p-1" />
                )}
            </header>

            <section className="space-y-6">
               
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-yellow-500">
                    <p className="text-sm font-semibold text-gray-500 flex items-center mb-1">
                        <FaTag className="mr-2" /> Tagline
                    </p>
                    <p className="text-xl italic font-medium text-gray-800">
                        "{data.tagline || 'A powerful, concise summary of your business.'}"
                    </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
                    <p className="text-sm font-semibold text-green-700 flex items-center mb-1">
                        <FaBullseye className="mr-2" /> Elevator Pitch (The Core Message)
                    </p>
                    <p className="text-gray-800 leading-relaxed">
                        {data.elevatorPitch || 'AI failed to generate the pitch. Please try again.'}
                    </p>
                </div>
                <div className="p-4 border-b border-dashed">
                    <p className="text-sm font-semibold text-gray-700 flex items-center mb-1">
                        <FaUserTie className="mr-2 text-red-500" /> Target Audience
                    </p>
                    <p className="text-gray-800">{data.targetAudience || 'Specific user demographic.'}</p>
                </div>

                {/* Unique Value Proposition (UVP) */}
                <div className="p-4">
                    <p className="text-sm font-semibold text-gray-700 flex items-center mb-1">
                        <FaLightbulb className="mr-2 text-purple-500" /> Unique Value Proposition
                    </p>
                    <p className="text-gray-800">{data.valueProposition || 'What makes your solution unique.'}</p>
                </div>
            </section>

            <footer className="mt-8 pt-4 border-t text-center">
                <button 
                    onClick={() => navigator.clipboard.writeText(JSON.stringify(data))}
                    className="bg-gray-200 text-gray-700 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold transition"
                >
                    Copy Pitch Data (JSON)
                </button>
            </footer>
        </div>
    );
};

export default PitchCard;