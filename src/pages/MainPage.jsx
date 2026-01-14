import React from 'react'
import { useNavigate } from 'react-router-dom'

const MainPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 to-pink-500 flex flex-col justify-center items-center p-8 text-white">
      <h1 className="text-5xl font-extrabold mb-6 text-center">
        Welcome to GigFlow
      </h1>
      <p className="max-w-xl text-center mb-12 text-lg">
        Discover amazing freelance gigs or post your own to connect with talented professionals.
      </p>

      <div className="flex gap-6">
        <button
          onClick={() => navigate('/gig-list')}
          className="bg-white text-purple-700 font-bold px-8 py-3 rounded-lg hover:bg-gray-200 transition"
        >
          Browse Gigs
        </button>
        <button
          onClick={() => navigate('/post-gig')}
          className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-purple-700 transition"
        >
          Post a Gig
        </button>
      </div>

      <div className="mt-10">
        <button
          onClick={() => navigate('/login')}
          className="underline text-sm hover:text-gray-300"
        >
          Login
        </button>
        <span className="mx-3">|</span>
        <button
          onClick={() => navigate('/register')}
          className="underline text-sm hover:text-gray-300"
        >
          Register
        </button>
      </div>
    </div>
  )
}

export default MainPage
