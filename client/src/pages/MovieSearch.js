import React, { useState } from 'react';
import axios from 'axios';

export default function MovieSearch(){
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function search(e){
    e.preventDefault();
    setLoading(true);
    try{
      const resp = await axios.get(`/api/external/movies?q=${encodeURIComponent(q)}`);
      // OMDB returns Search array
      setResults(resp.data.Search || []);
    }catch(err){
      alert('Search failed: ' + (err.response?.data?.error || err.message));
    }finally{setLoading(false)}
  }

  return (
    <div>
      <h2>Search Movies</h2>
      <form onSubmit={search} className="mb-3">
        <div className="input-group">
          <input className="form-control" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search movies" />
          <button className="btn btn-primary" disabled={loading}>Search</button>
        </div>
      </form>

      {results.length===0 && <p>No results</p>}
      <div className="row">
        {results.map(m=> (
          <div className="col-md-3 mb-3" key={m.imdbID}>
            <div className="card">
              <img src={m.Poster!=='N/A'?m.Poster:''} alt="poster" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">{m.Title}</h5>
                <p className="card-text">{m.Year}</p>
                {/* Add button to create a review for this movie (to implement) */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
