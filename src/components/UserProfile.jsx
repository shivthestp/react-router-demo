
import React from 'react';
import { useParams } from 'react-router-dom';
 
function UserProfile() {
  // This extracts the userId value from the URL
  const { userId } = useParams(); 
 
  return <h2>User Profile ID: {userId}</h2>;
}