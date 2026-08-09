import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Badge } from '../components/common/Badge';
import {
  User,
  ShieldCheck,
  TrendingUp,
  Compass,
  FileCheck,
  Award,
  Globe,
  Linkedin,
  Rocket,
  Check,
  Lock,
  Bell,
  Sun,
  Eye
} from 'lucide-react';

export const SettingsPage = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Extra settings states
  const [passwordForm, setPasswordForm] = useState({ current: '', newPassword: '' });
  const [notifPreferences, setNotifPreferences] = useState({ emailAlerts: true, matchingNotifs: true });
  const [themePreference, setThemePreference] = useState('Default');
  const [demoModeActive, setDemoModeActive] = useState(true);

  // Form states
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    vision: user?.vision || '',
    companyName: user?.companyName || '',
    investmentFirm: user?.investmentFirm || '',
    website: user?.website || '',
    linkedin: user?.linkedin || '',
    investmentRangeMin: user?.investmentRangeMin || 250000,
    investmentRangeMax: user?.investmentRangeMax || 2000000,
    preferredIndustries: user?.preferredIndustries?.join(', ') || 'AI/ML, MedTech, FinTech',
    preferredStages: user?.preferredStages?.join(', ') || 'Seed, Early Stage',
    yearsExperience: user?.yearsExperience || 10
  });

  const isFounder = user?.role === 'founder';

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const payload = { ...formData };
      
      if (!isFounder) {
        payload.preferredIndustries = formData.preferredIndustries.split(',').map(s => s.trim());
        payload.preferredStages = formData.preferredStages.split(',').map(s => s.trim());
      }

      const res = await axios.put('/api/v1/auth/onboarding', payload);
      if (res.data.success) {
        setUser(res.data.user);
        setMessage('Settings successfully updated.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Failed to update settings.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setMessage('Password changed successfully (Demo Simulation).');
    setPasswordForm({ current: '', newPassword: '' });
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-6 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 text-left">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-extrabold text-white">Settings & Profile</h1>
        <p className="text-xs text-[#CBD5E1] mt-1">Configure your personal and corporate parameters</p>
      </div>

      {message && (
        <div className="p-4 bg-purple-500/10 border border-purple-500/30 text-xs text-white rounded-xl flex items-center justify-between font-mono">
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Card: Read-only Profile Details */}
        <div className="space-y-6">
          <Card className="text-center p-6 space-y-4">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] rounded-2xl flex items-center justify-center font-black text-2xl text-white mx-auto uppercase">
              {user?.name ? user.name[0] : 'U'}
            </div>
            
            <div>
              <div className="flex items-center justify-center gap-1.5 mb-0.5">
                <h3 className="text-sm font-bold text-white">{user?.name}</h3>
                {user?.verificationStatus === 'verified' && (
                  <ShieldCheck className="w-4 h-4 text-[#10B981] fill-[#10B981]/10" />
                )}
              </div>
              <span className="text-[10px] text-[#CBD5E1] uppercase font-mono">{user?.role} Workspace</span>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-3.5 text-left text-xs font-mono">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#64748B] block">Firm / Organization</span>
                <span className="text-xs text-white font-bold">{formData.investmentFirm || 'ForgeFund Inc'}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#64748B] block">Ticket Range</span>
                <span className="text-xs text-[#10B981] font-bold">
                  ${formData.investmentRangeMin?.toLocaleString()} - ${formData.investmentRangeMax?.toLocaleString()} USD
                </span>
              </div>
            </div>
          </Card>

          {/* Quick Preferences Card */}
          <Card className="p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CBD5E1] font-bold">Preferences</h3>
            
            {/* Demo Mode Toggle */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-white">Demo Sandbox Active</span>
              <button 
                onClick={() => setDemoModeActive(!demoModeActive)} 
                className={`w-10 h-6 rounded-full p-1 transition-colors ${demoModeActive ? 'bg-[#10B981]' : 'bg-[#1E293B]'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${demoModeActive ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Theme Preference */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-white">System Theme</span>
              <select 
                value={themePreference}
                onChange={(e) => setThemePreference(e.target.value)}
                className="bg-[#0B1220] border border-white/10 text-xs rounded p-1 text-white"
              >
                <option value="Default">Default</option>
                <option value="Dark slate">Dark slate</option>
                <option value="Light SaaS">Light SaaS</option>
              </select>
            </div>
          </Card>
        </div>

        {/* Right Form Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile settings */}
          <Card className="p-8">
            <h3 className="text-sm font-bold text-white mb-6 border-b border-white/5 pb-3">Edit Profile Settings</h3>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Email"
                  value={formData.email}
                  disabled
                  required
                />
              </div>

              {!isFounder && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <Input
                    label="Investment Firm"
                    value={formData.investmentFirm}
                    onChange={(e) => setFormData({ ...formData, investmentFirm: e.target.value })}
                    required
                  />

                  <Input
                    label="Firm Website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    required
                  />

                  <Input
                    label="LinkedIn Profile"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    required
                  />

                  <Input
                    label="Preferred Industries (Comma separated)"
                    value={formData.preferredIndustries}
                    onChange={(e) => setFormData({ ...formData, preferredIndustries: e.target.value })}
                    required
                  />

                  <Input
                    label="Preferred Stages (Comma separated)"
                    value={formData.preferredStages}
                    onChange={(e) => setFormData({ ...formData, preferredStages: e.target.value })}
                    required
                  />

                  <Input
                    label="Years of Experience"
                    type="number"
                    value={formData.yearsExperience}
                    onChange={(e) => setFormData({ ...formData, yearsExperience: Number(e.target.value) })}
                    required
                  />

                  <Input
                    label="Min Ticket Size (USD)"
                    type="number"
                    value={formData.investmentRangeMin}
                    onChange={(e) => setFormData({ ...formData, investmentRangeMin: Number(e.target.value) })}
                    required
                  />

                  <Input
                    label="Max Ticket Size (USD)"
                    type="number"
                    value={formData.investmentRangeMax}
                    onChange={(e) => setFormData({ ...formData, investmentRangeMax: Number(e.target.value) })}
                    required
                  />
                </div>
              )}

              <div className="pt-4 flex justify-end">
                <Button variant="primary" type="submit" icon={Check} isLoading={loading}>
                  Save Profile
                </Button>
              </div>
            </form>
          </Card>

          {/* Password Settings */}
          <Card className="p-8">
            <h3 className="text-sm font-bold text-white mb-6 border-b border-white/5 pb-3">Update Security Credentials</h3>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  placeholder="••••••••"
                  required
                />
                <Input
                  label="New Password"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="pt-2 flex justify-end">
                <Button variant="secondary" type="submit" icon={Lock}>
                  Change Password
                </Button>
              </div>
            </form>
          </Card>

          {/* Notification preferences */}
          <Card className="p-8 space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-white/5 pb-3">Notification Preferences</h3>
            <div className="space-y-3 text-xs text-white">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notifPreferences.emailAlerts}
                  onChange={() => setNotifPreferences(prev => ({ ...prev, emailAlerts: !prev.emailAlerts }))}
                  className="bg-[#0B1220] border-white/10 rounded" 
                />
                Receive email summary alerts of matching investor opportunities
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notifPreferences.matchingNotifs}
                  onChange={() => setNotifPreferences(prev => ({ ...prev, matchingNotifs: !prev.matchingNotifs }))}
                  className="bg-[#0B1220] border-white/10 rounded" 
                />
                Notify me immediately when application status changes
              </label>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};
