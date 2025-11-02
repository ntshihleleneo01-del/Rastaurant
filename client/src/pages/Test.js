import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantSearch from './pages/RestaurantSearch';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <main className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<RestaurantSearch />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;