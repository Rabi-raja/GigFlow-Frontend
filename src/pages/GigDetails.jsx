import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import BidList from './BidList';
import { GigFlowContext } from '../assets/Context.jsx'

const GigDetails = () => {
  
  const { gigId } = useParams();
  const [gig, setGig] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const { userId } = useContext(GigFlowContext);  
  React.useEffect(() => {
    async function fetchGig() {
      try {
        const res = await axios.get(`http://localhost:8000/api/gigs/${gigId}`);
        setGig(res.data.data);
      } catch (error) {
        console.error("Failed to fetch gig", error);
      } finally {
        setLoading(false);
      }
    }
    fetchGig();
  }, [gigId]);

  if (loading) return <p>Loading...</p>;
  if (!gig) return <p>Gig not found</p>;

  return (
    
    <div>
      <h1 className="text-3xl font-bold">{gig.title}</h1>
      <p className="my-4">{gig.description}</p>
      <p><strong>Budget:</strong> ${gig.budget}</p>

      <Link 
        to={`/gigs/${gigId}/bid`} 
        className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700"
      >
        Place a Bid
      </Link>

     
      <BidList gigId={gigId} currentUserId={userId} />
    </div>
  );
};

export default GigDetails;

