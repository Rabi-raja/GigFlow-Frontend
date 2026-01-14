import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-8 text-white">
      <h1 className="text-5xl font-extrabold mb-12">Welcome to GigPortal</h1>
      
      <div className="space-x-6">
        <button 
          onClick={() => navigate('/login')} 
          className="px-8 py-4 bg-white text-purple-700 font-semibold rounded shadow hover:bg-gray-100 transition"
        >
          Login
        </button>

        <button 
          onClick={() => navigate('/register')} 
          className="px-8 py-4 bg-white text-purple-700 font-semibold rounded shadow hover:bg-gray-100 transition"
        >
          Register
        </button>
      </div>

      <div className="mt-20 space-x-6">
        <button 
          onClick={() => navigate('/gigs')} 
          className="px-8 py-4 border-2 border-white rounded hover:bg-white hover:text-purple-700 transition"
        >
          Browse Gigs
        </button>

        <button 
          onClick={() => navigate('/post-gig')} 
          className="px-8 py-4 border-2 border-white rounded hover:bg-white hover:text-purple-700 transition"
        >
          Post a Gig
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
