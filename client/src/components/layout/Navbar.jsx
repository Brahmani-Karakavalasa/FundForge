import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import {
  Sparkles,
  Command,
  Bell,
  User,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Compass,
  FileCheck,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';

export const Navbar = ({ onOpenCommandPalette, onOpenNotifications }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3' : 'bg-[#020617]/75 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              ForgeFund <span className="text-xs px-1.5 py-0.2 bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/30 rounded-md">AI</span>
            </span>
            <span className="text-[10px] text-[#CBD5E1] tracking-wider -mt-1 font-mono">FROM IDEA TO INVESTMENT</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {!isAuthenticated ? (
            <>
              <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                Home
              </Link>
              <Link to="/features" className={`text-sm font-medium transition-colors ${location.pathname === '/features' ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                Features
              </Link>
              <Link to="/marketplace" className={`text-sm font-medium transition-colors ${location.pathname.startsWith('/marketplace') ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                Investor Marketplace
              </Link>
              <Link to="/about" className={`text-sm font-medium transition-colors ${location.pathname === '/about' ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                About
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${location.pathname === '/dashboard' ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link to="/marketplace/opportunities" className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${location.pathname.startsWith('/marketplace') ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                <Compass className="w-4 h-4" />
                Investor Marketplace
              </Link>
              <Link to="/applications" className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${location.pathname.startsWith('/applications') ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                <FileCheck className="w-4 h-4" />
                My Applications
              </Link>
              <Link to="/schemes" className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${location.pathname === '/schemes' ? 'text-[#3B82F6]' : 'text-[#CBD5E1] hover:text-white'}`}>
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                Funding Programs
              </Link>
            </>
          )}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[12px] text-xs text-[#CBD5E1] hover:text-white transition-all"
          >
            <Command className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Search or Quick Action</span>
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-[#64748B]">⌘K</kbd>
          </button>

          {!isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link to="/role-select">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/role-select">
                <Button variant="primary" size="sm">Get Started</Button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {/* Notification Button */}
              <button
                onClick={onOpenNotifications}
                className="relative p-2 text-[#CBD5E1] hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#8B5CF6] rounded-full animate-ping" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#8B5CF6] rounded-full" />
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2.5 p-1.5 pl-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[14px] transition-colors"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] rounded-lg flex items-center justify-center font-bold text-xs text-white uppercase">
                    {user?.name ? user.name[0] : 'U'}
                  </div>
                  <div className="hidden lg:flex flex-col text-left">
                    <span className="text-xs font-semibold text-[#F8FAFC] leading-none">{user?.name}</span>
                    <span className="text-[10px] text-[#CBD5E1] capitalize mt-0.5">{user?.role}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#0B1220] border border-white/10 rounded-[18px] shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2.5 border-b border-white/5">
                      <p className="text-xs font-bold text-[#F8FAFC]">{user?.name}</p>
                      <p className="text-[11px] text-[#CBD5E1] truncate">{user?.email}</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <Badge variant={user?.role === 'investor' ? 'verified' : 'role'}>
                          {user?.role}
                        </Badge>
                      </div>
                    </div>
                    <Link
                      to="/settings"
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#CBD5E1] hover:text-white hover:bg-white/5"
                    >
                      <User className="w-4 h-4" />
                      Settings & Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#EF4444] hover:bg-rose-500/10 text-left transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#CBD5E1] hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Breadcrumbs Console Tracker */}
      {isAuthenticated && location.pathname !== '/' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 border-t border-white/5 flex items-center gap-1.5 text-[9px] text-[#64748B] font-mono uppercase tracking-wider">
          <Link to="/dashboard" className="hover:text-white">Console</Link>
          {location.pathname.split('/').filter(x => x).map((name, index, arr) => {
            const routeTo = `/${arr.slice(0, index + 1).join('/')}`;
            const isLast = index === arr.length - 1;
            return (
              <React.Fragment key={name}>
                <span>/</span>
                {isLast ? (
                  <span className="text-white font-bold">{name}</span>
                ) : (
                  <Link to={routeTo} className="hover:text-white">{name}</Link>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B1220] border-b border-white/10 px-4 py-6 space-y-4">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#F8FAFC]">Home</Link>
          <Link to="/features" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#F8FAFC]">Features</Link>
          <Link to="/marketplace" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#F8FAFC]">Marketplace</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#F8FAFC]">About</Link>
          {isAuthenticated && (
            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#3B82F6] font-semibold">Dashboard</Link>
          )}
        </div>
      )}
    </header>
  );
};
