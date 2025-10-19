import React, { useState } from 'react';
import Layout from './components/Layout.jsx';
import AuthForm from './components/AuthForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import PitchGenerator from './components/PitchGenerator.jsx';
import { useAuth } from './components/AuthProvider.jsx';
import './index.css';

const App = () => {
    const { user, loading } = useAuth();
    const [currentPage, setCurrentPage] = useState('create'); 

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <p className="text-xl font-semibold text-blue-600">
                    Authenticating user...
                </p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
               
                <AuthForm />
            </div>
        );
    }
    
    return (
        <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
            {currentPage === 'create' && <PitchGenerator />}
            {currentPage === 'dashboard' && <Dashboard />}
        </Layout>
    );
};

export default App;