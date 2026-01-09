import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import BrowseBikes from '../pages/BrowseBikes';
import BrowseRiders from '../pages/BrowseRiders';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/bikes" element={<BrowseBikes />} />
      <Route path="/riders" element={<BrowseRiders />} />
    </Routes>
  );
}
