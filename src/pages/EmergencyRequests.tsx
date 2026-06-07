import { Droplets, MapPin, Hospital, Clock, Phone, ChevronRight, Heart, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/src/context/AuthContext';

export default function EmergencyRequests() {
  const { user } = useAuth();
  const [urgentRequests, setUrgentRequests] = useState<any[]>([]);
  const isEligible = user?.role === 'donor' ? user.isEligible : true;

  const fetchUrgentRequests = async () => {
    try {
      const res = await fetch('/api/urgent-requests');
      if (res.ok) {
        setUrgentRequests(await res.json());
      }
    } catch (err) {
      console.error("Failed to fetch urgent requests", err);
    }
  };

  useEffect(() => {
    fetchUrgentRequests();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 border-l-4 border-primary pl-4">
            Emergency Requests
          </h1>
          <p className="text-gray-500 mt-2 ml-4">Every second counts. Your donation can change these stories.</p>
        </div>
        <div className="flex gap-2">
          {['All', 'Critical', 'High', 'Medium'].map((f) => (
            <button key={f} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors">
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {urgentRequests.length > 0 ? urgentRequests.map((request, idx) => (
          <motion.div
            key={request.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`
              relative bg-white border rounded-[2rem] p-6 shadow-sm overflow-hidden card-hover space-y-6
              ${request.priority === 'Critical' ? 'border-primary/30' : 'border-gray-100'}
            `}
          >
            {request.priority === 'Critical' && (
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl">
                CRITICAL NEED
              </div>
            )}
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center shrink-0">
                  <span className={`text-xl font-black ${request.priority === 'Critical' ? 'text-primary' : 'text-gray-900'}`}>
                    {request.bloodGroup}
                  </span>
                  <span className="text-[8px] font-bold text-gray-400">GROUP</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-extrabold text-gray-900 leading-tight">{request.hospitalName}</h3>
                    {request.isVerifiedSource && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 border border-green-100 font-black text-[8px] uppercase rounded-full tracking-wider shadow-xs shrink-0" title="Verified Hospital">
                        <ShieldCheck className="h-3 w-3 fill-green-50" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1 font-semibold">{request.department || 'Emergency Ward'} • {request.dist || '1.2 km'} away</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Priority Index</span>
                <span className="bg-red-50 text-red-650 font-black text-xs px-2.5 py-0.5 rounded-full border border-red-100 inline-block mt-1">
                  {request.priorityScore || 50}/100
                </span>
              </div>
            </div>

            {/* Structured Clinical Diagnosis & Patient Folder */}
            <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-gray-400 font-bold block text-[9.5px] uppercase tracking-wider">Patient Information</span>
                <p className="text-gray-900 font-black text-sm">{request.patientName || 'Ramesh Kumar'}</p>
                <p className="text-gray-500 font-semibold">{request.patientAge || '52'} Years Old</p>
              </div>
              <div className="space-y-1">
                <span className="text-gray-400 font-bold block text-[9.5px] uppercase tracking-wider">Responsible Doctor</span>
                <p className="text-gray-900 font-black text-sm">{request.doctorInCharge || 'Dr. Priya Sharma'}</p>
                <p className="text-gray-400 font-semibold uppercase text-[8px] tracking-widest">Dept. Cardiology</p>
              </div>
              <div className="col-span-2 pt-2 border-t border-gray-100">
                <span className="text-gray-400 font-bold block text-[9.5px] uppercase tracking-wider mb-1">Diagnosed Condition / Reason</span>
                <p className="text-red-800 bg-red-50 border border-red-100 rounded-lg px-2.5 py-1.5 font-bold leading-normal text-[11px]">
                  {request.medicalReason || 'Emergency Heart Bypass surgery requested.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-600 font-semibold">
                <Droplets className="h-4 w-4 text-primary" />
                <span>Demand Quant: <strong>{request.units} Units</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600 font-semibold justify-end">
                <Clock className="h-4 w-4 text-amber-500" />
                <span>Required By: <strong>{request.requiredBy || 'Immediate'}</strong></span>
              </div>
            </div>

            {request.notes && (
              <p className="text-xs text-gray-400 italic bg-gray-50/80 p-3 rounded-lg border">"{request.notes}"</p>
            )}
            
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <button 
                onClick={() => alert(`Direct Line to Tracing Desk: +91 99002 12345`)}
                className="flex items-center gap-2 text-xs text-gray-500 font-extrabold uppercase hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                Contact Desk
              </button>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={async () => {
                    try {
                      const res = await fetch(`/api/urgent-requests/${request.id}/respond-emergency`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ donorId: user?.id || 1, decision: 'Unable To Donate' })
                      });
                      if (res.ok) {
                        alert("Status submitted. Thank you for keeping the pool updated!");
                        fetchUrgentRequests();
                      }
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-500"
                >
                  Unable to Donate
                </button>

                <button 
                  onClick={async () => {
                    if (!isEligible) {
                      alert(`You are not eligible to donate yet. Please wait ${user?.daysRemaining} more days.`);
                      return;
                    }
                    try {
                      const res = await fetch(`/api/urgent-requests/${request.id}/respond-emergency`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ donorId: user?.id || 1, decision: 'Respond Now' })
                      });
                      if (res.ok) {
                        alert(`Thank you for volunteering! ${request.hospitalName} and Central Admin have been notified. Please head to the hospital immediately.`);
                        fetchUrgentRequests();
                      }
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  className={`flex items-center gap-1.5 font-black text-xs uppercase tracking-wider py-2 px-5 rounded-xl transition ${
                    isEligible 
                      ? 'bg-primary text-white hover:bg-primary/95 shadow-md shadow-primary/10' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isEligible ? 'Respond Now 🚀' : `Deferred (${user?.daysRemaining || 45}d)`}
                </button>
              </div>
            </div>
          </motion.div>
        )) : (
          <div className="md:col-span-2 text-center py-20 bg-gray-50 rounded-[2.5rem] border border-dashed border-gray-200">
            <p className="text-gray-400 font-medium">No emergency requests active at the moment.</p>
          </div>
        )}
      </div>
      
      <div className="mt-16 bg-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
        <div className="relative z-10 md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Don't see your match?</h2>
          <p className="text-gray-300 mb-8">
            Tell us your blood group and location, and we'll notify you as soon as there's an emergency nearby that matches your profile.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
              Set Alert Preference
            </button>
          </div>
        </div>
        <Droplets className="absolute -top-10 -right-10 h-64 w-64 text-primary opacity-20 rotate-12" />
        <Heart className="absolute -bottom-10 right-20 h-32 w-32 text-white opacity-5" />
      </div>
    </div>
  );
}
