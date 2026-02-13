import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import MapView from '@pages/Map View';
import MyRequests from '@pages/My Requests';
import Pricing from '@pages/Pricing';
import Contact from '@pages/Contact';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/map" element={<MapView />} />
      <Route path="/requests" element={<MyRequests />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;