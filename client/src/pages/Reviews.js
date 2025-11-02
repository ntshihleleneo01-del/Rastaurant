import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Reviews(){
  const [reviews, setReviews] = useState([]);

  useEffect(()=>{ fetchReviews(); }, []);
  async function fetchReviews(){
    try{
      const resp = await axios.get('/api/reviews');
      setReviews(resp.data);
    }catch(err){
      console.error(err);
    }
  }

  return (
    <div>
      <h2>All Reviews</h2>
      {reviews.length===0 && <p>No reviews yet.</p>}
      <div>
        {reviews.map(r=> (
          <div key={r.id} className="card mb-2">
            <div className="card-body">
              <h5 className="card-title">{r.title} <small className="text-muted">({r.type})</small></h5>
              <p className="card-text">{r.content}</p>
              <p className="mb-0">Rating: {r.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
