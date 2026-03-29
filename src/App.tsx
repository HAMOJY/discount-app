/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import Home from './pages/Home';
import Login from './pages/Login';
import OfferDetails from './pages/OfferDetails';
import BusinessDashboard from './pages/BusinessDashboard';
import QRScanner from './pages/QRScanner';
import MyQRCode from './pages/MyQRCode';
import Profile from './pages/Profile';
import Layout from './components/Layout';
import { getUserProfile } from './services/firestore';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const p = await getUserProfile(u.uid);
        setProfile(p);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E40AF]"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#F8FAFC] font-['Cairo']" dir="rtl">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route element={<Layout user={user} profile={profile} />}>
            <Route path="/" element={<Home />} />
            <Route path="/offer/:id" element={<OfferDetails />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
            <Route path="/my-qr" element={user ? <MyQRCode /> : <Navigate to="/login" />} />
            <Route path="/dashboard" element={profile?.type === 'business' ? <BusinessDashboard /> : <Navigate to="/" />} />
            <Route path="/scan" element={profile?.type === 'business' ? <QRScanner /> : <Navigate to="/" />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}
