import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Compass,
  FileCheck,
  Award,
  Sparkles,
  Users,
  Briefcase,
  ChevronRight,
  ShieldCheck,
  FolderOpen,
  Bell,
  User as UserIcon,
  Settings
} from 'lucide-react';

export const SidebarNav = () => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [myStartupId, setMyStartupId] = useState('startup_profile_01');

  useEffect(() => {
    const fetchMyStartup = async () => {
      try {
        const res = await axios.get('/api/v1/startups');
        if (res.data.success) {
          const found = res.data.startups.find(s => s.founderId === user?._id || s.founderId === user?.id);
          if (found) {
            setMyStartupId(found._id || found.id);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    if (isAuthenticated && user?.role === 'founder') {
      fetchMyStartup();
    }
  }, [user, isAuthenticated]);

  if (!isAuthenticated) return null;

  const isFounder = user?.role === 'founder';

  // Grouped Navigation Items per role (§5)
  const navigationGroups = isFounder
    ? [
        {
          title: 'Dashboard',
          items: [
            { name: 'Command Center', path: '/dashboard', icon: LayoutDashboard },
            { name: 'My Startup', path: '/startups/new', icon: Briefcase }
          ]
        },
        {
          title: 'AI Tools',
          items: [
            { name: 'AI Evaluation', path: `/ai/evaluation/${myStartupId}`, icon: Sparkles },
            { name: 'Growth Roadmap', path: `/ai/roadmap/${myStartupId}`, icon: FileCheck },
            { name: 'AI Pitch Practice', path: `/ai/simulation/${myStartupId}`, icon: Users }
          ]
        },
        {
          title: 'Funding',
          items: [
            { name: 'Investor Marketplace', path: '/marketplace/opportunities', icon: Compass },
            { name: 'My Applications', path: '/applications', icon: FolderOpen },
            { name: 'Funding Programs', path: '/schemes', icon: Award }
          ]
        },
        {
          title: 'Account',
          items: [
            { name: 'Notifications', path: '/notifications', icon: Bell },
            { name: 'Profile', path: '/profile', icon: UserIcon },
            { name: 'Settings', path: '/settings', icon: Settings }
          ]
        }
      ]
    : [
        {
          title: 'Dashboard',
          items: [
            { name: 'Intelligence Center', path: '/dashboard', icon: LayoutDashboard }
          ]
        },
        {
          title: 'Funding',
          items: [
            { name: 'Investor Marketplace', path: '/marketplace/opportunities', icon: Compass },
            { name: 'Venture Applications', path: '/applications', icon: FolderOpen }
          ]
        },
        {
          title: 'Account',
          items: [
            { name: 'Notifications', path: '/notifications', icon: Bell },
            { name: 'Profile', path: '/profile', icon: UserIcon },
            { name: 'Settings', path: '/settings', icon: Settings }
          ]
        }
      ];

  const sidebarTheme = isFounder ? 'founder-panel border-purple-500/10' : 'bg-[#090d16] border-[#1e293b]';
  const accentColor = isFounder ? 'text-[#8B5CF6]' : 'text-[#10B981]';
  const activeBg = isFounder ? 'bg-purple-500/10 border-purple-500/30' : 'bg-[#1e293b]/50 border-[#10B981]/40';

  return (
    <aside className={`w-64 hidden lg:flex flex-col shrink-0 min-h-screen p-6 border-r ${sidebarTheme} pt-28 space-y-6 transition-all duration-300`}>
      {/* Role Indicator Widget */}
      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] text-[#CBD5E1] uppercase font-mono block">Role Mode</span>
          <span className="text-xs font-black text-white uppercase tracking-tight">
            {isFounder ? 'Founder' : 'Investor'}
          </span>
        </div>
        <ChevronRight className={`w-4 h-4 ${accentColor}`} />
      </div>

      {/* Navigation Sections */}
      <div className="space-y-6 flex-1 text-left">
        {navigationGroups.map((group, idx) => (
          <div key={idx} className="space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-mono text-[#64748B] font-bold block px-2">
              {group.title}
            </span>
            <div className="space-y-1">
              {group.items.map((item, itemIdx) => {
                const isActive = location.pathname === item.path;
                const IconComponent = item.icon;

                return (
                  <Link
                    key={itemIdx}
                    to={item.path}
                    className={`w-full flex items-center gap-3 px-3 py-2 border border-transparent rounded-xl text-xs font-semibold transition-all ${
                      isActive ? `${activeBg} text-white` : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? accentColor : 'text-[#64748B]'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic Floating Help / AI Bubble Shortcut */}
      {isFounder && (
        <div className="pt-4 border-t border-white/5 text-center">
          <button
            onClick={() => navigate(`/ai/simulation/${myStartupId}`)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] text-xs font-bold text-white rounded-xl shadow-lg shadow-purple-500/20 hover:scale-105 transition-transform"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Practice Room</span>
          </button>
        </div>
      )}
    </aside>
  );
};
