import { useState } from 'react';
import { auth, db } from '../firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, getDoc } from 'firebase/firestore';
import { Scan, Camera, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function QRScanner() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [manualCode, setManualCode] = useState('');

  const handleScan = async (code: string) => {
    setLoading(true);
    try {
      // In a real app, we'd use a QR library to get the code from camera
      // Here we simulate finding the user by their QR code string
      const q = query(collection(db, 'users'), where('qrCode', '==', code));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setResult({ status: 'error', message: 'الرمز غير صحيح أو منتهي الصلاحية' });
      } else {
        const userData = snapshot.docs[0].data();
        setResult({ status: 'success', user: userData });
        
        // Record the scan
        await addDoc(collection(db, 'qr_scans'), {
          userId: userData.id,
          businessId: auth.currentUser?.uid, // Simplified for demo
          scannedAt: serverTimestamp()
        });
      }
    } catch (err) {
      setResult({ status: 'error', message: 'حدث خطأ أثناء التحقق' });
    } finally {
      setLoading(false);
      setScanning(false);
    }
  };

  return (
    <div className="p-6 flex flex-col h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ماسح الرموز</h1>
        <p className="text-gray-500 text-sm">قم بمسح رمز الزبون لتطبيق الخصم</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {!scanning && !result ? (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setScanning(true)}
            className="w-64 h-64 bg-[#1E40AF]/5 rounded-[60px] border-4 border-dashed border-[#1E40AF]/20 flex flex-col items-center justify-center gap-4 text-[#1E40AF]"
          >
            <Camera size={64} strokeWidth={1.5} />
            <span className="font-bold">ابدأ المسح</span>
          </motion.button>
        ) : scanning ? (
          <div className="w-full max-w-xs aspect-square bg-black rounded-[40px] relative overflow-hidden">
            <div className="absolute inset-0 border-[40px] border-black/40"></div>
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#1E40AF] animate-scan"></div>
            <button 
              onClick={() => setScanning(false)}
              className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur rounded-full text-white"
            >
              <X size={20} />
            </button>
            {/* Simulation: Auto-scan after 2s */}
            <div className="absolute bottom-10 left-0 right-0 text-center">
              <p className="text-white/60 text-xs">جاري البحث عن رمز...</p>
              <button 
                onClick={() => handleScan('USER_DEMO_CODE')}
                className="mt-4 px-4 py-2 bg-white/10 text-white text-[10px] rounded-full"
              >
                محاكاة مسح ناجح
              </button>
            </div>
          </div>
        ) : null}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`w-full max-w-xs p-8 rounded-[40px] text-center ${
                result.status === 'success' ? 'bg-green-50' : 'bg-red-50'
              }`}
            >
              {result.status === 'success' ? (
                <>
                  <CheckCircle2 size={64} className="text-green-500 mx-auto mb-6" />
                  <h2 className="text-xl font-bold text-gray-900 mb-2">تم التحقق بنجاح</h2>
                  <p className="text-gray-500 text-sm mb-8">الزبون: {result.user.name}</p>
                  <button 
                    onClick={() => setResult(null)}
                    className="w-full bg-green-500 text-white font-bold py-4 rounded-2xl"
                  >
                    موافق
                  </button>
                </>
              ) : (
                <>
                  <AlertCircle size={64} className="text-red-500 mx-auto mb-6" />
                  <h2 className="text-xl font-bold text-gray-900 mb-2">فشل التحقق</h2>
                  <p className="text-gray-500 text-sm mb-8">{result.message}</p>
                  <button 
                    onClick={() => setResult(null)}
                    className="w-full bg-red-500 text-white font-bold py-4 rounded-2xl"
                  >
                    حاول مرة أخرى
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8">
        <p className="text-center text-gray-400 text-xs mb-4">أو أدخل الرمز يدوياً</p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="أدخل الرمز هنا"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            className="flex-1 bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-[#1E40AF]/20"
          />
          <button 
            onClick={() => handleScan(manualCode)}
            className="bg-[#1E40AF] text-white px-6 rounded-2xl font-bold text-sm"
          >
            تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}
