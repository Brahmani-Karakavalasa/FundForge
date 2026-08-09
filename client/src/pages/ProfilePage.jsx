import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { User, Mail, ShieldAlert, Award, FileText, Globe } from 'lucide-react';

export const ProfilePage = () => {
  const { user } = useAuth();
  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/api/v1/startups');
        if (res.data.success) {
          const myStartup = res.data.startups.find(s => s.founderId === user?._id || s.founderId === user?.id);
          setStartup(myStartup);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] pt-28 px-4 max-w-4xl mx-auto">
        <SkeletonLoader count={3} />
      </div>
    );
  }

  const isFounder = user?.role === 'founder';

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-4xl mx-auto space-y-8 text-left">
      <div className="flex items-center justify-between border-b border-white/5 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white text-2xl font-black">
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white">{user?.name}</h1>
            <span className="text-xs font-mono text-[#CBD5E1] block uppercase">{user?.role} Account Mode</span>
          </div>
        </div>
        <Badge variant="ai">Verified Account</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Personal details info */}
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CBD5E1] font-bold">Personal Details</h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-white">{user?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#10B981]" />
                <span className="text-white">{user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#8B5CF6]" />
                <span className="text-white">Role: {user?.role?.toUpperCase()}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Startup / Firm info */}
        <div className="md:col-span-2 space-y-6">
          {isFounder ? (
            <Card className="p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#3B82F6] font-bold">Startup Profile Details</h3>
              
              {startup ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-white uppercase">{startup.name}</h4>
                      <p className="text-xs text-[#CBD5E1] mt-1">{startup.tagline}</p>
                    </div>
                    <Badge variant="success">{startup.stage}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-mono border-t border-white/5 pt-3">
                    <div>
                      <span className="text-[#64748B] block">Sector:</span>
                      <span className="text-white">{startup.industry}</span>
                    </div>
                    <div>
                      <span className="text-[#64748B] block">Funding Goal:</span>
                      <span className="text-[#10B981] font-bold">${startup.fundingRequired?.toLocaleString()} USD</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-white/5">
                    <span className="text-xs font-semibold text-[#CBD5E1] block">Website:</span>
                    <a href={startup.website} target="_blank" rel="noreferrer" className="text-xs text-[#3B82F6] flex items-center gap-1 hover:underline">
                      <Globe className="w-4 h-4" /> {startup.website}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-[#CBD5E1] italic">
                  No startup registered yet. Setup your startup in Dashboard to display details here.
                </div>
              )}
            </Card>
          ) : (
            <Card className="p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold">Investor Firm Details</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white uppercase">{user?.investmentFirm || 'VC Fund Partner'}</h4>
                    <p className="text-xs text-[#CBD5E1] mt-1">{user?.website || 'Horizon Capital Partners'}</p>
                  </div>
                  <Badge variant="ai">VC Investor</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono border-t border-white/5 pt-3">
                  <div>
                    <span className="text-[#64748B] block">LinkedIn:</span>
                    <span className="text-white">{user?.linkedin || 'https://linkedin.com'}</span>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">Status:</span>
                    <span className="text-[#10B981] font-bold">Verified Partner</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Seeded Documents list */}
          {isFounder && startup && (
            <Card className="p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#CBD5E1] font-bold">Uploaded Documents</h3>
              <div className="space-y-3">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#8B5CF6]" />
                    <span className="text-xs font-bold text-white">Proposal & Deck Appendix</span>
                  </div>
                  <a href={startup.pitchDeckUrl} target="_blank" rel="noreferrer" className="text-xs text-[#3B82F6] hover:underline">
                    View
                  </a>
                </div>
              </div>
            </Card>
          )}
        </div>

      </div>
    </div>
  );
};
