import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import axios from 'axios';
import { User, ChannelType, MessageData } from './types.ts';
import { Auth } from './components/Auth.tsx';
import { Dashboard } from './components/Dashboard.tsx';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Check generic auth state on mount (optional)
  useEffect(() => {
    const saved = localStorage.getItem('nexa_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('nexa_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexa_user');
  };

  return (
    <div className="h-screen w-full bg-bg font-sans selection:bg-accent/30">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full w-full"
          >
            <Auth onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <Dashboard user={user} onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
