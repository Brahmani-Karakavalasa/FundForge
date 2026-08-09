import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, CheckCircle2, Sparkles, FileCheck, Calendar } from 'lucide-react';
import { Badge } from './Badge';

export const NotificationsDrawer = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/v1/notifications');
      if (res.data.success) {
        setNotifications(res.data.notifications);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await axios.put('/api/v1/notifications');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelect = (link) => {
    onClose();
    if (link) navigate(link);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020617]/70 backdrop-blur-sm"
        />

        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md"
          >
            <div className="h-full flex flex-col bg-[#0B1220] border-l border-white/10 shadow-2xl overflow-y-scroll">
              {/* Header */}
              <div className="px-6 py-5 bg-[#020617]/60 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#8B5CF6]" />
                  <h2 className="text-sm font-bold text-white">Notifications Panel</h2>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={handleMarkAllRead} className="text-[11px] text-[#3B82F6] hover:underline">
                    Mark all read
                  </button>
                  <button onClick={onClose} className="p-1.5 text-[#64748B] hover:text-white rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* List */}
              <div className="flex-1 p-4 space-y-3">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#CBD5E1]">
                    No notifications at this time.
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif._id || notif.id}
                      onClick={() => handleSelect(notif.link)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        notif.read
                          ? 'bg-[#020617]/40 border-white/5 opacity-80'
                          : 'bg-[#1E293B]/40 border-purple-500/20 hover:border-purple-500/40 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 shrink-0">
                          {notif.type === 'application' && <FileCheck className="w-4 h-4 text-[#3B82F6]" />}
                          {notif.type === 'evaluation' && <Sparkles className="w-4 h-4 text-[#8B5CF6]" />}
                          {notif.type === 'meeting' && <Calendar className="w-4 h-4 text-[#10B981]" />}
                          {(!notif.type || (notif.type !== 'application' && notif.type !== 'evaluation' && notif.type !== 'meeting')) && <Bell className="w-4 h-4 text-[#64748B]" />}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-white">{notif.title}</span>
                            {!notif.read && <span className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full shrink-0" />}
                          </div>
                          <p className="text-[11px] text-[#CBD5E1] leading-relaxed">{notif.description}</p>
                          <span className="text-[9px] text-[#64748B] block pt-1">{new Date(notif.createdAt || Date.now()).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
