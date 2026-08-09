import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Badge } from '../components/common/Badge';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const faqs = [
    { q: 'How is the Funding Readiness score calculated?', a: 'We calculate it dynamically based on stage weight, team size, documented achievements, target markets, and uploaded pitch files.' },
    { q: 'Can investors see my private deck files?', a: 'Only if your profile privacy settings are configured as Public or Verified Investors Only. You retain full control over access permissions.' },
    { q: 'Is there a fee to practice on the AI Pitch Practice room?', a: 'Practicing objections is completely free for all registered founders during our initial rollout.' }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-12 text-left">
      <div className="text-center space-y-4">
        <Badge variant="ai">Support Portal</Badge>
        <h1 className="text-4xl font-extrabold text-white">Get in Touch</h1>
        <p className="text-sm text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          Have questions about the platform or need help configuring your startup evaluation?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Form */}
        <Card className="p-6">
          <h3 className="text-base font-bold text-white mb-4 uppercase tracking-wider">Send a Message</h3>
          
          {submitted ? (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-xs text-white rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
              <span>Message submitted successfully! Our team will respond shortly.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-[#0B1220] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">
                Submit Message
              </Button>
            </form>
          )}
        </Card>

        {/* Info & FAQ */}
        <div className="space-y-8">
          <Card className="p-6 space-y-4">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Office Details</h3>
            <div className="space-y-3 text-xs font-mono text-[#CBD5E1]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                <span>support@forgefund.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#10B981]" />
                <span>+1 (555) 019-2834</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8B5CF6]" />
                <span>100 Pine Street, San Francisco, CA</span>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="space-y-1 text-left">
                  <h4 className="text-xs font-bold text-white">{faq.q}</h4>
                  <p className="text-[11px] text-[#CBD5E1] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
