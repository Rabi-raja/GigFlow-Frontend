import React from 'react';
import { Link } from 'react-router-dom';

const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
    
      <header className="bg-[#1e293b] text-[#f8fafc] p-4 flex justify-between items-center shadow-md">
        <div className="text-2xl font-semibold tracking-wide">
          <Link to="/" className="hover:text-cyan-400 transition">
            GigFlow
          </Link>
        </div>
        <nav className="space-x-6 text-lg font-medium">
          <Link to="/gig-list" className="hover:text-cyan-400 transition">
            Gigs
          </Link>
          <Link to="/post-gig" className="hover:text-cyan-400 transition">
            Post Gig
          </Link>
          <Link to="/login" className="hover:text-cyan-400 transition">
            Login
          </Link>
          <Link to="/register" className="hover:text-cyan-400 transition">
            Register
          </Link>
        </nav>
      </header>

   
      <main className="flex-grow p-8 max-w-5xl mx-auto w-full">
        {children}
      </main>

     
      <footer className="bg-[#334155] text-[#e0e7ff] p-4 text-center text-sm font-light">
        &copy; {new Date().getFullYear()} GigFlow. All rights reserved.
      </footer>
    </div>
  );
};

export default PageLayout;
