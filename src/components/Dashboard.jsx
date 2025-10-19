import React, { useEffect, useState } from 'react';
import { db } from '../config/firebase.js';
import { useAuth } from './AuthProvider';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

const Dashboard = () => {
    const { user } = useAuth();
    const [pitches, setPitches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPitches = async () => {
            if (!user) return;
            setLoading(true);
            setError(null);
            
            try {
                const q = query(
                    collection(db, "pitches"),
                    where("userId", "==", user.uid),
                    orderBy("createdAt", "desc")
                );
                
                const querySnapshot = await getDocs(q);
                const fetchedPitches = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                
                setPitches(fetchedPitches);
            } catch (err) {
                console.error("Error fetching pitches:", err);
                setError("Failed to load your saved pitches.");
            } finally {
                setLoading(false);
            }
        };

        fetchPitches();
    }, [user]);

    if (loading) return <div className="text-center py-10">Loading your dashboard...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-8">My Saved Pitches ({pitches.length})</h1>
            
            {pitches.length === 0 ? (
                <div className="text-center p-10 border rounded-lg bg-gray-100">
                    <p className="text-lg text-gray-600">You haven't saved any pitches yet. Create one now!</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {pitches.map((pitch) => (
                        <div key={pitch.id} className="p-5 bg-white shadow-md rounded-xl border border-green-100 hover:shadow-lg transition">
                            <h2 className="text-xl font-extrabold text-green-700">{pitch.pitchData.startupName}</h2>
                            <p className="text-sm italic text-gray-500 mb-2">"{pitch.pitchData.tagline}"</p>
                            <p className="text-gray-700 mt-3">{pitch.pitchData.elevatorPitch}</p>
                            <p className="text-xs text-gray-400 mt-4">Saved: {new Date(pitch.createdAt.toDate()).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;