import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { User, Phone, Mail, LogOut, ChevronLeft, Camera, Settings, Shield, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) return;
      const docRef = doc(db, 'users', auth.currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProfile(docSnap.data());
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleLogout = () => signOut(auth);

  if (loading) return <div className="p-10 text-center">جاري التحميل...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold text-gray-900">الملف الشخصي</h1>
        <button className="p-3 bg-gray-50 rounded-2xl text-gray-600">
          <Settings size={20} />
        </button>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative mb-4">
          <div className="w-28 h-28 bg-gray-100 rounded-[40px] flex items-center justify-center text-4xl overflow-hidden border-4 border-white shadow-lg">
            {profile?.photoURL ? (
              <img src={profile.photoURL} alt="" className="w-full h-full object-cover" />
            ) : (
              '👤'
            )}
          </div>
          <button className="absolute bottom-0 left-0 p-2 bg-[#1E40AF] text-white rounded-xl border-4 border-white">
            <Camera size={16} />
          </button>
        </div>
        <h2 className="text-xl font-bold text-gray-900">{profile?.name}</h2>
        <p className="text-gray-400 text-sm">{profile?.type === 'business' ? 'صاحب مشروع' : 'زبون مميز'}</p>
      </div>

      {/* Stats (for customer) */}
      {profile?.type === 'customer' && (
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-[#1E40AF] p-6 rounded-[32px] text-white">
            <p className="text-white/60 text-[10px] mb-1">خصومات مستخدمة</p>
            <h3 className="text-2xl font-bold">12</h3>
          </div>
          <div className="bg-[#F59E0B] p-6 rounded-[32px] text-white">
            <p className="text-white/60 text-[10px] mb-1">إجمالي التوفير</p>
            <h3 className="text-2xl font-bold">240$</h3>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 px-2 uppercase tracking-wider">الإعدادات العامة</h3>
        
        <button className="w-full flex items-center justify-between p-5 bg-white rounded-3xl border border-gray-50 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#1E40AF]">
              <User size={20} />
            </div>
            <span className="text-sm font-bold text-gray-700">تعديل البيانات</span>
          </div>
          <ChevronLeft size={18} className="text-gray-300" />
        </button>

        <button className="w-full flex items-center justify-between p-5 bg-white rounded-3xl border border-gray-50 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-[#F59E0B]">
              <Bell size={20} />
            </div>
            <span className="text-sm font-bold text-gray-700">الإشعارات</span>
          </div>
          <ChevronLeft size={18} className="text-gray-300" />
        </button>

        <button className="w-full flex items-center justify-between p-5 bg-white rounded-3xl border border-gray-50 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
              <Shield size={20} />
            </div>
            <span className="text-sm font-bold text-gray-700">الأمان والخصوصية</span>
          </div>
          <ChevronLeft size={18} className="text-gray-300" />
        </button>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-5 bg-red-50 rounded-3xl border border-red-100 mt-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-red-500 shadow-sm">
              <LogOut size={20} />
            </div>
            <span className="text-sm font-bold text-red-600">تسجيل الخروج</span>
          </div>
        </button>
      </div>
    </div>
  );
}
