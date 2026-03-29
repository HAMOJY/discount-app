import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Search, QrCode, Heart, User, LayoutDashboard, ScanLine } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  user: any;
  profile: any;
}

export default function Layout({ user, profile }: LayoutProps) {
  const location = useLocation();
  const isBusiness = profile?.type === 'business';

  const navItems = isBusiness ? [
    { icon: LayoutDashboard, label: 'الإحصائيات', path: '/dashboard' },
    { icon: Home, label: 'العروض', path: '/' },
    { icon: ScanLine, label: 'مسح QR', path: '/scan' },
    { icon: User, label: 'حسابي', path: '/profile' },
  ] : [
    { icon: Home, label: 'الرئيسية', path: '/' },
    { icon: Search, label: 'البحث', path: '/search' },
    { icon: QrCode, label: 'رمزي', path: '/my-qr' },
    { icon: Heart, label: 'المفضلة', path: '/favorites' },
    { icon: User, label: 'حسابي', path: '/profile' },
  ];

  return (
    <div className="pb-20">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-sm overflow-x-hidden">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors",
                location.pathname === item.path ? "text-[#1E40AF]" : "text-gray-400"
              )}
            >
              <item.icon size={24} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
