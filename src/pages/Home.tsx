import { useState, useEffect } from 'react';
import { Search as SearchIcon, ChevronLeft, Bell } from 'lucide-react';
import { getOffers } from '../services/firestore';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'all', name: 'الكل', icon: '🏷️' },
  { id: 'food', name: 'المطاعم', icon: '🍴' },
  { id: 'fashion', name: 'الملابس', icon: '👕' },
  { id: 'electronics', name: 'الإلكترونيات', icon: '📱' },
  { id: 'beauty', name: 'الجمال', icon: '💄' },
  { id: 'sports', name: 'الرياضة', icon: '⚽' },
];

export default function Home() {
  const [offers, setOffers] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      setLoading(true);
      const data = await getOffers(selectedCategory);
      setOffers(data || []);
      setLoading(false);
    };
    fetchOffers();
  }, [selectedCategory]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-gray-400 text-sm">صباح الخير</p>
          <h1 className="text-xl font-bold text-gray-900">أهلاً بك في خُصومات</h1>
        </div>
        <button className="p-2 bg-gray-50 rounded-xl text-gray-600">
          <Bell size={20} />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="ابحث عن متاجر أو عروض..."
          className="w-full bg-gray-50 border-none rounded-2xl py-4 pr-12 pl-4 text-sm focus:ring-2 focus:ring-[#1E40AF]/20"
        />
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-gray-900">الفئات</h2>
          <button className="text-[#1E40AF] text-sm font-medium">عرض الكل</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex flex-col items-center gap-2 min-w-[70px] transition-all ${
                selectedCategory === cat.name ? 'scale-105' : ''
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                selectedCategory === cat.name ? 'bg-[#1E40AF] text-white' : 'bg-white'
              }`}>
                {cat.icon}
              </div>
              <span className={`text-xs font-medium ${
                selectedCategory === cat.name ? 'text-[#1E40AF]' : 'text-gray-500'
              }`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Offers */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-gray-900">أفضل العروض</h2>
          <button className="text-[#1E40AF] text-sm font-medium">عرض الكل</button>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#1E40AF]"></div>
          </div>
        ) : (
          <div className="grid gap-4">
            {offers.map((offer) => (
              <Link to={`/offer/${offer.id}`} key={offer.id}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-2xl overflow-hidden">
                    {offer.image ? (
                      <img src={offer.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      '🛍️'
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm">{offer.title}</h3>
                    <p className="text-gray-400 text-xs">{offer.businessName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[#F59E0B] font-bold text-lg">{offer.discountPercent}%</span>
                    <p className="text-[10px] text-gray-400">خصم</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
