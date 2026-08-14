import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faUsersCog } from '@fortawesome/free-solid-svg-icons';

export const Layout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Início', icon: faHome },
    { path: '/admin', label: 'Admin', icon: faUsersCog },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b border-brand-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Ministério da Graça" className="h-10 md:h-12 object-contain" />
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname === item.path
                  ? 'text-brand-600'
                  : 'text-gray-500 hover:text-brand-500'
                  }`}
              >
                <FontAwesomeIcon icon={item.icon} />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-brand-100 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-10">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 text-xs font-medium transition-colors ${location.pathname === item.path
                ? 'text-brand-600'
                : 'text-gray-500 hover:text-brand-500'
                }`}
            >
              <FontAwesomeIcon icon={item.icon} className="text-lg" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
};
