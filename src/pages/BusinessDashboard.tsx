import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell, PieChart, Pie
} from 'recharts';
import { Users, QrCode, TrendingUp, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

const data = [
  { name: 'السبت', value: 400 },
  { name: 'الأحد', value: 300 },
  { name: 'الاثنين', value: 600 },
  { name: 'الثلاثاء', value: 800 },
  { name: 'الأربعاء', value: 500 },
  { name: 'الخميس', value: 900 },
  { name: 'الجمعة', value: 1200 },
];

const socialData = [
  { name: 'Instagram', value: 400, color: '#E1306C' },
  { name: 'Facebook', value: 300, color: '#1877F2' },
  { name: 'TikTok', value: 300, color: '#000000' },
];

export default function BusinessDashboard() {
  const [stats, setStats] = useState({
    visits: 1240,
    scansToday: 45,
    totalScans: 890,
    growth: 12.5
  });

  return (
    <div className="p-6 pb-24">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">لوحة التحكم</h1>
        <p className="text-gray-500 text-sm">متابعة أداء مشروعك التجاري</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#1E40AF] mb-4">
            <Users size={20} />
          </div>
          <p className="text-gray-400 text-xs mb-1">إجمالي الزيارات</p>
          <h3 className="text-xl font-bold text-gray-900">{stats.visits}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-[#F59E0B] mb-4">
            <QrCode size={20} />
          </div>
          <p className="text-gray-400 text-xs mb-1">مسح QR اليوم</p>
          <h3 className="text-xl font-bold text-gray-900">{stats.scansToday}</h3>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-gray-900">عمليات المسح</h2>
          <div className="flex items-center gap-1 text-green-500 text-xs font-bold">
            <TrendingUp size={14} />
            <span>+{stats.growth}%</span>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: '#F8FAFC' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              />
              <Bar dataKey="value" fill="#1E40AF" radius={[4, 4, 4, 4]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Social Sources */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 mb-8">
        <h2 className="font-bold text-gray-900 mb-6">مصادر الزيارات</h2>
        <div className="flex items-center gap-8">
          <div className="h-32 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={socialData}
                  innerRadius={35}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {socialData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-3">
            {socialData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs text-gray-500">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50">
        <h2 className="font-bold text-gray-900 mb-6">آخر العمليات</h2>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-lg">👤</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">محمد أحمد</p>
                  <p className="text-[10px] text-gray-400">منذ 5 دقائق</p>
                </div>
              </div>
              <span className="text-xs font-bold text-green-500">تم الخصم</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
