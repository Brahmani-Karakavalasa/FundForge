import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Compass } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 text-center bg-[#020617]">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-[#8B5CF6] mx-auto">
          <Compass className="w-8 h-8" />
        </div>
        <h1 className="text-6xl font-black text-white">404</h1>
        <h2 className="text-xl font-bold text-white">Page Not Found</h2>
        <p className="text-xs text-[#CBD5E1]">
          The page you are looking for doesn't exist or has been relocated.
        </p>
        <Button variant="primary" size="md" onClick={() => navigate('/')}>
          Return to Home
        </Button>
      </div>
    </div>
  );
};
