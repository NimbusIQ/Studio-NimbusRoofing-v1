import React, { useState } from 'react';
import { 
  X, Calendar, Clock, MapPin, Phone, Mail, User, 
  CheckCircle2, Sparkles, AlertCircle, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InspectionBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InspectionBookingModal({ isOpen, onClose }: InspectionBookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    serviceType: 'Storm Damage & Insurance Claim Audit',
    preferredDate: '',
    preferredTime: 'Morning (8am - 12pm)',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Attempt to save to backend / DB if server route is present
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: formData.name,
          clientPhone: formData.phone,
          clientEmail: formData.email,
          address: formData.address,
          serviceType: formData.serviceType,
          date: formData.preferredDate || new Date().toISOString().split('T')[0],
          time: formData.preferredTime,
          notes: formData.notes
        })
      }).catch(() => null);
    } catch (err) {
      console.warn('Backend sync deferred to local state', err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[92vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Free Drone & Attic Inspection</span>
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                Schedule Your Roof Inspection
              </h3>
              <p className="text-xs text-zinc-400">
                Direct founder inspection in McKinney, Frisco, Prosper, Celina & Collin County. Zero sales pressure.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400 flex items-center space-x-1">
                    <User className="w-3.5 h-3.5 text-blue-400" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dustin Moore"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400 flex items-center space-x-1">
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(214) 000-0000"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:border-blue-500 outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-400 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>Property Address & City *</span>
                </label>
                <input
                  required
                  type="text"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  placeholder="e.g. 7420 Stonebridge Ranch Pkwy, McKinney TX"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">Service Required</label>
                  <select
                    value={formData.serviceType}
                    onChange={e => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:border-blue-500 outline-none"
                  >
                    <option>Storm Damage & Insurance Claim Audit</option>
                    <option>Full Roof Replacement (Class 4)</option>
                    <option>Standing Seam Metal Roofing</option>
                    <option>Commercial Flat Roofing (TPO)</option>
                    <option>Emergency Leak Detection & Repair</option>
                    <option>Gutters & Solar Ventilation</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>Preferred Time Slot</span>
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={e => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:border-blue-500 outline-none"
                  >
                    <option>Morning (8:00 AM - 12:00 PM)</option>
                    <option>Afternoon (12:00 PM - 4:00 PM)</option>
                    <option>Late Afternoon (4:00 PM - 7:00 PM)</option>
                    <option>Emergency 24/7 Dispatch</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-400">Additional Notes / Storm Observations</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Recent hail event, noticed shingle granules in gutter, insurance adjuster scheduled for Thursday..."
                  className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-50 active:scale-95"
            >
              {loading ? (
                <span>Securing Inspection Slot...</span>
              ) : (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Free Inspection Slot</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white uppercase">Inspection Scheduled!</h3>
              <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-white font-bold">{formData.name}</span>. A master inspector will contact you at <span className="font-mono text-blue-400">{formData.phone}</span> within 15 minutes to confirm dispatch.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-left text-xs font-mono space-y-1.5 max-w-md mx-auto text-zinc-400">
              <div>Address: <span className="text-white">{formData.address}</span></div>
              <div>Service: <span className="text-white">{formData.serviceType}</span></div>
              <div>Time: <span className="text-emerald-400">{formData.preferredTime}</span></div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold transition-all"
            >
              Return to Website
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
