import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { Mail, CheckCircle2, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const res = await axios.get('/api/v1/notifications');
        if (res.data.success) {
          setNotifications(res.data.notifications);
        }
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifs();
  }, []);

  const markAllRead = async () => {
    try {
      await axios.put('/api/v1/notifications/mark-read');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] pt-28 px-4 max-w-4xl mx-auto">
        <SkeletonLoader count={3} />
      </div>
    );
  }

  const getIcon = (type) => {
    switch (type) {
      case 'application': return <CheckCircle2 className="w-5 h-5 text-[#10B981]" />;
      case 'evaluation': return <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />;
      default: return <Info className="w-5 h-5 text-[#3B82F6]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-3xl mx-auto space-y-6 text-left">
      <div className="flex justify-between items-center border-b border-white/5 pb-4">
        <div>
          <Badge variant="ai">Notification History</Badge>
          <h1 className="text-3xl font-extrabold text-white mt-1">Notifications</h1>
        </div>
        <button onClick={markAllRead} className="text-xs font-mono text-[#3B82F6] hover:underline">
          Mark All As Read
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12 text-xs text-[#CBD5E1] italic">
          No notifications recorded yet.
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <Card
              key={notif._id || notif.id}
              className={`p-4 border transition-all flex items-start gap-4 ${
                notif.read ? 'bg-[#0B1220]/40 border-white/5' : 'bg-purple-500/5 border-purple-500/20 shadow-md shadow-purple-500/5'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {getIcon(notif.type)}
              </div>
              <div className="space-y-1 text-left flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-white uppercase">{notif.title}</h4>
                  <span className="text-[9px] text-[#64748B] font-mono">
                    {notif.createdAt ? new Date(notif.createdAt).toLocaleDateString() : 'Just now'}
                  </span>
                </div>
                <p className="text-[11px] text-[#CBD5E1] leading-relaxed">{notif.description}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
