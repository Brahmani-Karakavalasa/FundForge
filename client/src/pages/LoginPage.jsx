import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Card } from '../components/common/Card';
import { Sparkles, Mail, Lock, AlertCircle, Rocket, ShieldCheck } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'founder';

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  const handleDemoLogin = async (email) => {
    setError('');
    setLoading(true);
    const result = await login(email, 'securepass123');
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  const isFounder = role === 'founder';
  const pageTheme = isFounder ? 'theme-founder bg-[#020412]' : 'theme-investor bg-[#05070a]';
  const cardStyle = isFounder ? 'founder-panel border-purple-500/20' : 'bg-[#090d16] border-[#1e293b] border-t-4 border-t-[#10B981] rounded-none';
  const accentColor = isFounder ? 'text-[#8B5CF6]' : 'text-[#10B981]';

  return (
    <div className={`min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden ${pageTheme}`}>
      {/* Visual highlights */}
      {isFounder ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      ) : (
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(rgba(16,185,129,0.02)_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />
      )}

      <Card className={`w-full max-w-md relative z-10 p-8 ${cardStyle}`}>
        <div className="text-center mb-8">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ${
            isFounder 
              ? 'bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] text-white shadow-purple-500/20' 
              : 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 rounded-none'
          }`}>
            {isFounder ? <Rocket className="w-6 h-6 animate-pulse" /> : <ShieldCheck className="w-6 h-6" />}
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase font-mono">
            {isFounder ? 'Founder Login' : 'Investor Login'}
          </h2>
          <p className="text-[10px] text-[#CBD5E1] mt-1 font-mono uppercase tracking-wider">
            Enter your credentials below
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-2 text-xs text-[#EF4444] font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder={isFounder ? "founder@starlight.ai" : "meera@horizoncap.vc"}
            icon={Mail}
            required
            className={!isFounder ? 'rounded-none border-[#1e293b] focus:border-[#10B981]' : ''}
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="••••••••"
            icon={Lock}
            required
            className={!isFounder ? 'rounded-none border-[#1e293b] focus:border-[#10B981]' : ''}
          />

          <div className="flex items-center justify-between text-[11px] font-mono">
            <label className="flex items-center gap-2 text-[#CBD5E1] cursor-pointer">
              <input type="checkbox" className="bg-[#0B1220] border-white/10 text-[#3B82F6] rounded" />
              Remember Me
            </label>
            <Link to="/forgot-password" className={`${accentColor} hover:underline`}>
              Forgot Password?
            </Link>
          </div>

          <Button 
            type="submit" 
            variant={isFounder ? 'primary' : 'secondary'} 
            size="lg" 
            className={`w-full ${!isFounder ? 'rounded-none border-[#10B981] bg-[#10B981]/15 text-[#10B981] hover:bg-[#10B981]/25' : ''}`}
            isLoading={loading}
          >
            Sign In
          </Button>
        </form>

        {/* Demo Mode Quick Access Controls (§1) */}
        <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
          <span className="text-[10px] text-[#CBD5E1] uppercase font-mono tracking-widest block text-center font-bold">
            Demo Mode Quick Access
          </span>
          
          <div className="space-y-3">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-wider text-[#3B82F6] block mb-1.5 font-mono font-bold">Select Demo Founder Account:</span>
              <div className="grid grid-cols-3 gap-2">
                {['demo.founder1@forgefund.ai', 'demo.founder2@forgefund.ai', 'demo.founder3@forgefund.ai'].map((email, idx) => (
                  <button
                    key={email}
                    type="button"
                    onClick={() => handleDemoLogin(email)}
                    disabled={loading}
                    className="py-1 px-1.5 text-[9px] bg-white/5 border border-white/10 hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 text-white rounded-lg font-mono transition-all text-center truncate"
                  >
                    Founder {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-left">
              <span className="text-[9px] uppercase tracking-wider text-[#10B981] block mb-1.5 font-mono font-bold">Select Demo Investor Account:</span>
              <div className="grid grid-cols-3 gap-2">
                {['demo.investor1@forgefund.ai', 'demo.investor2@forgefund.ai', 'demo.investor3@forgefund.ai'].map((email, idx) => (
                  <button
                    key={email}
                    type="button"
                    onClick={() => handleDemoLogin(email)}
                    disabled={loading}
                    className="py-1 px-1.5 text-[9px] bg-white/5 border border-white/10 hover:border-[#10B981] hover:bg-[#10B981]/10 text-white rounded-lg font-mono transition-all text-center truncate"
                  >
                    Investor {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <p className="text-[9px] text-[#CBD5E1] leading-relaxed text-center font-mono">
            Click any account to bypass credentials and log in instantly.
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 text-center text-xs text-[#CBD5E1] font-mono">
          First time access?{' '}
          <Link to={`/register?role=${role}`} className={`${accentColor} font-bold hover:underline`}>
            Register Here
          </Link>
        </div>
      </Card>
    </div>
  );
};
