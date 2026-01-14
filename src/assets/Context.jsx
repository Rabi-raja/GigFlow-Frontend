import React, { useEffect, useState } from 'react';
import axios from 'axios';

export const GigFlowContext = React.createContext();

export const Provider = ({ children }) => {
  const [userId, setUserId] = useState();

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await axios.get('http://localhost:8000/api/auth/me', { withCredentials: true });
        setUserId(res.data.user._id);
      } catch (error) {
        setUserId(undefined);
        console.error("Failed to fetch user", error);
      }
    }
    fetchUser();
  }, []);

  return (
    <GigFlowContext.Provider value={{ userId, setUserId }}>
      {children}
    </GigFlowContext.Provider>
  );
};
