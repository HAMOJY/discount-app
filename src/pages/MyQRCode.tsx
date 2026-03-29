import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'motion/react';
import { Copy, RefreshCw, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';

export default function MyQRCode() {
  const navigate = useNavigate();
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

  if (loading) return <div className="p-10 text-center">جاري التحميل...</div>;

  return (
    <div className="p-6 flex flex-col items-center min-h-screen">
      <div className="w-full flex justify-between items-center mb-10">
        <button onClick={() => navigate(-1)} className="p-3 bg-gray-50 rounded-2xl text-gray-900">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-xl font-bold">رمز الخصم الخاص بي</h1>
        <div className="w-12"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-[40px] shadow-xl shadow-gray-100 flex flex-col items-center w-full max-w-xs relative border border-gray-50"
      >
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{profile?.name || 'مستخدم خُصومات'}</h2>
          <p className="text-gray-400 text-sm">امسح الرمز للحصول على الخصم</p>
        </div>

        <div className="p-6 bg-gray-50 rounded-3xl mb-8 relative">
          <QRCodeSVG 
            value={profile?.qrCode || 'NO_CODE'} 
            size={200}
            level="H"
            includeMargin={true}
          />
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#1E40AF]/30 animate-pulse"></div>
        </div>

        <div className="w-full space-y-4">
          <p className="text-center text-xs text-gray-400">رمزك التعريفي</p>
          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <span className="font-mono font-bold text-[#1E40AF] tracking-widest">
              {profile?.qrCode?.split('_')[1] || '34GHPI14'}
            </span>
            <button className="text-gray-400 hover:text-[#1E40AF]">
              <Copy size={18} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 text-center px-8">
        <p className="text-gray-400 text-xs leading-relaxed">
          هذا الرمز مخصص لاستخدامك الشخصي فقط. يتم تجديد الرمز تلقائياً لضمان أمان حسابك.
        </p>
        <button className="mt-6 flex items-center gap-2 text-[#1E40AF] font-bold text-sm mx-auto">
          <RefreshCw size={16} />
          تحديث الرمز الآن
        </button>
      </div>
    </div>
  );
}
