import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Formik, Form } from 'formik';
import { toast } from 'react-toastify';

const BidList = ({ gigId, currentUserId }) => {
  const [bids, setBids] = useState([]);
  const [gigOwnerId, setGigOwnerId] = useState(null);
  const [gigStatus, setGigStatus] = useState("open");

 
  useEffect(() => {
    axios.get(`http://localhost:8000/api/bids/${gigId}`, {
      withCredentials: true,
    })
    .then(res => setBids(res.data.data || []))
    .catch(() => toast.error("Failed to load bids"));
  }, [gigId]);

  
  useEffect(() => {
    axios.get(`http://localhost:8000/api/gigs/${gigId}`)
      .then(res => {
        setGigOwnerId(res.data.data.ownerId);
        setGigStatus(res.data.data.status);
      })
      .catch(() => toast.error("Failed to load gig"));
  }, [gigId]);

 const isOwner = currentUserId && gigOwnerId && currentUserId.toString() === gigOwnerId.toString();


  const hireBid = async (bidId, setSubmitting) => {
    try {
      await axios.patch(
        `http://localhost:8000/api/bids/${bidId}/hire`,
        {},
        { withCredentials: true }
      );

      toast.success("Freelancer hired!");

      setBids(prev =>
        prev.map(b =>
          b._id === bidId
            ? { ...b, status: "hired" }
            : { ...b, status: "rejected" }
        )
      );

      setGigStatus("assigned");
    } catch (err) {
      toast.error(err.response?.data?.message || "Hire failed");
    } finally {
      setSubmitting(false);
    }
  };
console.log({ currentUserId, gigOwnerId, gigStatus, isOwner });

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Bids</h2>

      {bids.map(bid => (
        <div key={bid._id} className="border p-4 rounded mb-3">
          <p>{bid.message}</p>
          <p><strong>${bid.price}</strong></p>
          <p>Status: {bid.status}</p>

          {isOwner && gigStatus === "open" && bid.status === "pending" && (
            <Formik
              initialValues={{}}
              onSubmit={(values, { setSubmitting }) =>
                hireBid(bid._id, setSubmitting)
              }
            >
              {({ isSubmitting }) => (
                <Form>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 bg-green-600 text-white px-4 py-1 rounded disabled:opacity-50"
                  >
                    {isSubmitting ? "Hiring..." : "Hire"}
                  </button>
                </Form>
              )}
            </Formik>
          )}
        </div>
      ))}
    </div>
  );
};

export default BidList;
