import { useState } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
// import GigList from './pages/GigList.jsx'
import { io } from 'socket.io-client';
import { useEffect } from 'react'
import { GigFlowContext } from './assets/Context.jsx'
import PostGig from './pages/PostGig.jsx';
import './App.css'
import { useContext } from 'react'
import MainPage from './pages/MainPage.jsx';
import GigList from './pages/GigList.jsx';
import LandingPage from './pages/GigDashbaord.jsx';
import PageLayout from './components/PageLayout.jsx';
import BidForm from './pages/BidForm.jsx';
import GigDetails from './pages/GigDetails.jsx';


function App() {
  const {userId} = useContext(GigFlowContext)

  useEffect(() => {
    if(!userId)
   return;

    const socket = io('http://localhost:8000', 
      {
        query: {userId},
      }
    )
    socket.on("freelancer-hired", (data)=>
    {
      alert(data.message)
    })
  
    return () => {
      socket.disconnect()
    }
  }, [userId])
  
 
  return (
    <>
     <BrowserRouter>
     
     <Routes>
      <Route path="/" element={<MainPage />} />
        <Route path="/dashboard" element={<LandingPage/>} />
      <Route path= '/login' element = {<Login />} />
      <Route path= '/register' element = {<Register />} />
      <Route path= '/post-gig' element = {<PostGig />} />

      <Route path= '/gig-list' element = {<GigList />} /> 
      <Route path="/gigs/:gigId/bid" element={<BidForm />} /> 
      <Route path="/gigs/:gigId" element={<GigDetails />} />

     </Routes>
    
     </BrowserRouter>
    </>
  )
}

export default App
