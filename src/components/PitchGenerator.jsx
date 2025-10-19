import React, { useState } from 'react';
import { callGeneratePitch, db } from '../config/firebase.js';
import { useAuth } from './AuthProvider';
import { addDoc, collection } from 'firebase/firestore';
import PitchCard from './PitchCard.jsx';
import uploadImage from '../utils/cloudinary';

const PitchGenerator = () => {
    const { user, loading: authLoading } = useAuth();
    const [idea, setIdea] = useState('');
    const [tone, setTone] = useState('formal');
    const [logoFile, setLogoFile] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);
    const [generatedPitch, setGeneratedPitch] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user || loadingAI || !idea.trim()) return;

        setLoadingAI(true);
        setGeneratedPitch(null);
        let logoUrl = null;

        try {
         
            if (logoFile) {
                logoUrl = await uploadImage(logoFile); 
            }
            const result = await callGeneratePitch({ idea, tone });
            const data = result.data; 
            
            await addDoc(collection(db, "pitches"), {
                userId: user.uid,
                ideaInput: idea.trim(),
                pitchData: data,
                logoUrl: logoUrl,
                createdAt: new Date()
            });
            
            setGeneratedPitch({ ...data, logoUrl });

        } catch (error) {
            console.error("Pitch generation error:", error.message);
            alert(`Error generating pitch: ${error.message}`);
        } finally {
            setLoadingAI(false);
        }
    };

    if (authLoading) return <div className="text-center py-10">Loading authentication...</div>;
    if (!user) return <div className="text-center py-10 text-red-600">Please log in to use PitchCraft.</div>;

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6">PitchCraft 🚀</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow-lg rounded-xl">
                <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder='Enter your startup idea here (e.g., "An AI tool for generating personalized study plans").'
                    className="w-full p-4 border border-gray-300 rounded-lg min-h-40 focus:ring-blue-500"
                    required
                />
                
                <div className="flex justify-between items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <label className="font-semibold text-gray-700">Tone:</label>
                        <select value={tone} onChange={(e) => setTone(e.target.value)}
                            className="p-2 border rounded-md">
                            <option value="formal">Formal</option>
                            <option value="investor">Investor-Ready</option>
                            <option value="fun">Fun/Casual</option>
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Upload Logo Concept (Optional)</label>
                        <input type="file" onChange={(e) => setLogoFile(e.target.files[0])} 
                               className="block w-full text-sm text-gray-500" />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loadingAI || !idea.trim()}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-bold transition"
                >
                    {loadingAI ? 'Crafting the Pitch... ⏳' : 'Generate Pitch & Save'}
                </button>
            </form>

            {generatedPitch && <PitchCard data={generatedPitch} />}
        </div>
    );
};

export default PitchGenerator;