import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { Stars, LogIn } from 'lucide-react';
import { motion } from 'motion/react';

export function AdminLogin() {
  const { user, isAdmin, login, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (user && isAdmin) return <Navigate to="/admin" replace />;

  const handleLogin = async () => {
    try {
      await login();
      navigate('/admin');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please ensure you are an authorized admin.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/5 border border-white/10 p-12 rounded-3xl text-center"
      >
        <Stars className="w-16 h-16 text-[#D4AF37] mx-auto mb-8" />
        <h1 className="text-3xl font-bold mb-4 text-white">Admin Access</h1>
        <p className="text-white/50 mb-10 leading-relaxed">
          Please sign in with your authorized Google account to manage the WorldClass platform.
        </p>
        
        <button
          onClick={handleLogin}
          className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#B8962E] transition-all transform hover:scale-[1.02]"
        >
          <LogIn className="w-5 h-5" /> Sign in with Google
        </button>
        
        {user && !isAdmin && (
          <p className="mt-6 text-red-500 text-sm font-medium">
            Account {user.email} is not authorized as an admin.
          </p>
        )}
      </motion.div>
    </div>
  );
}
