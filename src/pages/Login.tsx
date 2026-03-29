import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { motion } from 'motion/react';
import { Phone, Lock, User, Building2 } from 'lucide-react';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [userType, setUserType] = useState<'customer' | 'business'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegister) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await setDoc(doc(db, 'users', user.uid), {
          id: user.uid,
          email,
          name,
          phone,
          type: userType,
          createdAt: serverTimestamp(),
          qrCode: `USER_${user.uid}_${Date.now()}`
        });

        if (userType === 'business') {
          await setDoc(doc(db, 'businesses', `BIZ_${user.uid}`), {
            id: `BIZ_${user.uid}`,
            userId: user.uid,
            name: name,
            category: 'عام',
            createdAt: serverTimestamp()
          });
        }
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-8 bg-white">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-[#1E40AF] rounded-3xl mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
            %
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">خُصومات</h1>
          <p className="text-gray-500">وفر أكثر مع كل عملية شراء</p>
        </div>

        <div className="flex bg-gray-50 p-1 rounded-2xl mb-8">
          <button
            onClick={() => setIsRegister(false)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              !isRegister ? 'bg-white shadow-sm text-[#1E40AF]' : 'text-gray-400'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            onClick={() => setIsRegister(true)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              isRegister ? 'bg-white shadow-sm text-[#1E40AF]' : 'text-gray-400'
            }`}
          >
            حساب جديد
          </button>
        </div>

        {isRegister && (
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setUserType('customer')}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                userType === 'customer' ? 'border-[#1E40AF] bg-[#1E40AF]/5' : 'border-gray-100'
              }`}
            >
              <User size={24} className={userType === 'customer' ? 'text-[#1E40AF]' : 'text-gray-400'} />
              <span className={`text-xs font-bold ${userType === 'customer' ? 'text-[#1E40AF]' : 'text-gray-400'}`}>أنا زبون</span>
            </button>
            <button
              onClick={() => setUserType('business')}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                userType === 'business' ? 'border-[#1E40AF] bg-[#1E40AF]/5' : 'border-gray-100'
              }`}
            >
              <Building2 size={24} className={userType === 'business' ? 'text-[#1E40AF]' : 'text-gray-400'} />
              <span className={`text-xs font-bold ${userType === 'business' ? 'text-[#1E40AF]' : 'text-gray-400'}`}>صاحب مشروع</span>
            </button>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          {isRegister && (
            <div className="relative">
              <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="الاسم الكامل"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pr-12 pl-4 text-sm focus:ring-2 focus:ring-[#1E40AF]/20"
                required
              />
            </div>
          )}
          <div className="relative">
            <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pr-12 pl-4 text-sm focus:ring-2 focus:ring-[#1E40AF]/20"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pr-12 pl-4 text-sm focus:ring-2 focus:ring-[#1E40AF]/20"
              required
            />
          </div>

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1E40AF] text-white font-bold py-4 rounded-2xl shadow-lg shadow-[#1E40AF]/30 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'جاري التحميل...' : isRegister ? 'إنشاء حساب' : 'تسجيل الدخول'}
          </button>
        </form>
      </div>
    </div>
  );
}
