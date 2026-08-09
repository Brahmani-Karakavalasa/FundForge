import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Card } from '../components/common/Card';
import { Sparkles, User, Mail, Lock, AlertCircle, ShieldCheck, Rocket } from 'lucide-react';

export const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'founder';

  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: role
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register(formData.name, formData.email, formData.password, role);
    setLoading(false);

    if (result.success) {
      navigate('/onboarding');
    } else {
      setError(result.message);
    }
  };

  const isFounder = role === 'founder';
  const pageTheme = isFounder ? 'theme-founder bg-[#020412]' : 'theme-investor bg-[#05070a]';
  const cardStyle = isFounder ? 'founder-panel border-purple-500/20' : 'bg-[#090d16] border-[#1e293b] border-t-4 border-t-[#10B981] rounded-none';
  const accentColor = isFounder ? 'text-[#8B5CF6]' : 'text-[#10B981]';

  return (
    <div className={`min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden ${pageTheme}`}>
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
            {isFounder ? 'Founder Register' : 'Investor Register'}
          </h2>
          <p className="text-[10px] text-[#CBD5E1] mt-1 font-mono uppercase tracking-wider">
            Create your account below
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-2 text-xs text-[#EF4444] font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={isFounder ? "Ananya Sharma" : "Meera Kapoor"}
            icon={User}
            required
            className={!isFounder ? 'rounded-none border-[#1e293b] focus:border-[#10B981]' : ''}
          />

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
            placeholder="At least 6 characters"
            icon={Lock}
            required
            className={!isFounder ? 'rounded-none border-[#1e293b] focus:border-[#10B981]' : ''}
          />

          <Button 
            type="submit" 
            variant={isFounder ? 'primary' : 'secondary'} 
            size="lg" 
            className={`w-full mt-2 ${!isFounder ? 'rounded-none border-[#10B981] bg-[#10B981]/15 text-[#10B981] hover:bg-[#10B981]/25' : ''}`}
            isLoading={loading}
          >
            Register
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs text-[#CBD5E1] font-mono">
          Already enrolled?{' '}
          <Link to={`/login?role=${role}`} className={`${accentColor} font-bold hover:underline`}>
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};
