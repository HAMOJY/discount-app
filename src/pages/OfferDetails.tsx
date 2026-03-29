import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronRight, Share2, MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function OfferDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [offer, setOffer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffer = async () => {
      if (!id) return;
      const docRef = doc(db, 'offers', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setOffer({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    };
    fetchOffer();
  }, [id]);

  if (loading) return <div className="p-10 text-center">جاري التحميل...</div>;
  if (!offer) return <div className="p-10 text-center">العرض غير موجود</div>;

  return (
    <div className="relative">
      {/* Header Image */}
      <div className="h-80 bg-gray-200 relative">
        {offer.image ? (
          <img src={offer.image} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">🛍️</div>
        )}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur rounded-2xl text-gray-900"
        >
          <ChevronRight size={24} />
        </button>
        <button className="absolute top-6 left-6 p-3 bg-white/80 backdrop-blur rounded-2xl text-gray-900">
          <Share2 size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-[40px] -mt-10 relative p-8 min-h-screen">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{offer.title}</h1>
            <p className="text-gray-500 text-sm">{offer.businessName}</p>
          </div>
          <div className="bg-[#F59E0B]/10 px-4 py-2 rounded-2xl">
            <span className="text-[#F59E0B] font-bold text-xl">{offer.discountPercent}%</span>
            <span className="text-[#F59E0B] text-xs block">خصم</span>
          </div>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="font-bold text-gray-900 mb-3">عن العرض</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              {offer.description || 'استمتع بخصم حصري عند استخدام تطبيق خُصومات في هذا المتجر. العرض ساري لفترة محدودة.'}
            </p>
          </section>

          <section className="bg-gray-50 p-6 rounded-3xl space-y-4">
            <h2 className="font-bold text-gray-900 mb-1">معلومات التواصل</h2>
            <div className="flex items-center gap-4 text-gray-600">
              <MapPin size={18} className="text-[#1E40AF]" />
              <span className="text-sm">المنطقة الصناعية، شارع 14</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <Phone size={18} className="text-[#1E40AF]" />
              <span className="text-sm">0599000000</span>
            </div>
            <div className="flex gap-4 pt-2">
              <button className="p-3 bg-white rounded-xl shadow-sm text-pink-600"><Instagram size={20} /></button>
              <button className="p-3 bg-white rounded-xl shadow-sm text-blue-600"><Facebook size={20} /></button>
            </div>
          </section>

          <button 
            onClick={() => navigate('/my-qr')}
            className="w-full bg-[#1E40AF] text-white font-bold py-5 rounded-2xl shadow-lg shadow-[#1E40AF]/30 active:scale-95 transition-all mt-8"
          >
            استخدام الخصم
          </button>
        </div>
      </div>
    </div>
  );
}
