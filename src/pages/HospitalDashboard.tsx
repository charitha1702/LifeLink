import React, { useState, useEffect } from 'react';
import { 
  Droplets, Users, Activity, Plus, FileText, ChevronRight, Search, 
  Bell, AlertTriangle, Clock, TrendingUp, Microscope, 
  MapPin, Truck, CheckCircle, Info, X, Phone, Heart, 
  ShieldCheck, BarChart3, Calendar, ShieldAlert, XCircle, Zap, Sparkles,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl overflow-hidden border border-gray-100"
        >
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-2xl font-black text-gray-900">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="h-6 w-6 text-gray-400" />
            </button>
          </div>
          <div className="p-8 max-h-[70vh] overflow-y-auto no-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export default function HospitalDashboard() {
  const { user } = useAuth();
  const [inventory, setInventory] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [labStats, setLabStats] = useState<any>(null);
  const [traceability, setTraceability] = useState<any[]>([]);
  const [rareDonors, setRareDonors] = useState<any[]>([]);
  const [transferRequests, setTransferRequests] = useState<any[]>([]);
  const [urgentRequests, setUrgentRequests] = useState<any[]>([]);
  const [performance, setPerformance] = useState<any>(null);
  const [verification, setVerification] = useState<any>(null);
  
  // Modals state
  const [isUrgentModalOpen, setIsUrgentModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState<any>(null);
  const [isCampModalOpen, setIsCampModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [invRes, statsRes, labRes, traceRes, rareRes, perfRes, transferRes, urgentRes] = await Promise.all([
        fetch('/api/hospital/inventory'),
        fetch('/api/hospital/stats'),
        fetch('/api/lab/stats'),
        fetch('/api/hospital/traceability'),
        fetch('/api/hospital/rare-donors'),
        fetch('/api/hospital/performance'),
        fetch('/api/transfer-requests'),
        fetch('/api/urgent-requests')
      ]);
      
      if (invRes.ok) setInventory(await invRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
      if (labRes.ok) setLabStats(await labRes.json());
      if (traceRes.ok) setTraceability(await traceRes.json());
      if (rareRes.ok) setRareDonors(await rareRes.json());
      if (perfRes.ok) setPerformance(await perfRes.json());
      if (transferRes.ok) setTransferRequests(await transferRes.json());
      if (urgentRes.ok) {
        const reqs = await urgentRes.json();
        setUrgentRequests(reqs.filter((r: any) => r.hospitalName === (user?.name || 'Manipal Hospital, Bengaluru')));
      }

      if (user?.id) {
        const verifRes = await fetch(`/api/hospital/verification/${user.id}`);
        if (verifRes.ok) {
          setVerification(await verifRes.json());
        }
      }
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUrgentRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch('/api/hospital/urgent-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          hospitalName: user?.name || 'Manipal Hospital, Bengaluru',
          hospitalId: user?.id || 2,
        }),
      });
      if (res.ok) {
        setIsUrgentModalOpen(false);
        fetchData();
        alert('Urgent blood request posted successfully. Matching donors have been notified.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const details = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/hospital/verify-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hospitalId: user?.id,
          credentials: details
        })
      });
      if (res.ok) {
        setIsVerifyModalOpen(false);
        // reload verification details
        const verifRes = await fetch(`/api/hospital/verification/${user?.id}`);
        if (verifRes.ok) {
          setVerification(await verifRes.ok ? await verifRes.json() : null);
        }
        alert('Credentials submitted successfully! Compliance team has been notified.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTransferRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch('/api/transfer-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          donorId: selectedDonor.id,
          donorName: selectedDonor.name,
          donorBloodGroup: selectedDonor.group,
          hospitalName: user?.name || 'Manipal Hospital, Bengaluru'
        }),
      });
      
      if (res.ok) {
        setIsTransferModalOpen(false);
        fetchData();
        alert('Transfer request sent successfully to the donor.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleManageStock = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch('/api/hospital/manage-stock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          units: Number(data.units)
        }),
      });
      if (res.ok) {
        setIsStockModalOpen(false);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const donorMatches = [
    { name: 'Roshini N', group: 'O-', distance: '2.4 km', status: 'Available', phone: '+91 99887 76655', email: 'roshini.n@gmail.com' },
    { name: 'Aditya Bhat', group: 'O-', distance: '3.1 km', status: 'Donated Today', phone: '+91 99776 65544', email: 'aditya.bhat@yahoo.com' },
    { name: 'Meghana Naik', group: 'AB-', distance: '0.9 km', status: 'Available', phone: '+91 99665 54433', email: 'meghana.naik@outlook.com' },
  ];

  const criticalShortages = inventory.filter(item => item.status === 'Critical' || item.status === 'Out of Stock');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {!user?.subscription && (
        <div className="mb-8 p-6 bg-gradient-to-r from-red-50 to-amber-50 border border-amber-200 rounded-[2rem] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 animate-pulse">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-red-100 text-red-650 rounded-2xl shrink-0">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-gray-950 font-sans tracking-tight text-base uppercase">Premium Subscription Required</h3>
              <p className="text-xs text-gray-650 mt-1 leading-relaxed max-w-2xl font-serif">
                To unlock advanced regional matching registries, automated inventory forecasting models, and clinical transfers, your healthcare node requires an active subscription license. Your institutional dashboard is running in read-only sandbox mode.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <a 
              href="/pricing"
              className="inline-block px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-600/10"
            >
              Activate Premium Plan
            </a>
          </div>
        </div>
      )}

      <header className="mb-8 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-black text-gray-900">Hospital Portal</h1>
            {verification?.verificationStatus === 'verified' && (
              <span className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 border border-green-100 font-extrabold text-[10px] uppercase rounded-full tracking-wider shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 fill-green-100" />
                VERIFIED
              </span>
            )}
          </div>
          <p className="text-gray-500 mt-1">{user?.name || 'Manipal Hospital, Bengaluru'} • HealthLink ID: KA-HOS-2026-001</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsUrgentModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Post Urgent Request
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inventory Management */}
        <div className="lg:col-span-2 space-y-8">
          {/* Urgent Blood Requests Tracking Center */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-primary" />
                Urgent Blood Requests Tracking Center
              </h3>
              <span className="text-[10px] bg-red-50 text-red-650 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                Active Orders ({urgentRequests.length})
              </span>
            </div>
            
            {urgentRequests.length > 0 ? (
              <div className="space-y-4">
                {urgentRequests.map((req) => {
                  const currentStatus = req.status || 'Pending Review';
                  const stages = ['Pending Review', 'Approved', 'Blood Reserved', 'In Transit', 'Delivered', 'Completed'];
                  const scoreColor = req.priorityScore >= 80 ? 'text-red-650 bg-red-50 border-red-100 font-extrabold' : req.priorityScore >= 50 ? 'text-amber-600 bg-amber-50 border-amber-100 font-extrabold' : 'text-blue-650 bg-blue-50 border-blue-100 font-extrabold';

                  return (
                    <div key={req.id} className="p-6 bg-gray-50 rounded-[1.8rem] border border-gray-100 hover:border-primary/10 transition-all space-y-4">
                      {/* Top Header Row with Order ID & Score */}
                      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-200/50 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-gray-400 font-mono">ORDER ID: #{String(req.id).slice(-6)}</span>
                          {req.isVerifiedSource && (
                            <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-wider border border-green-100">
                              ✓ Verified Source
                            </span>
                          )}
                        </div>
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] uppercase tracking-wider ${scoreColor}`}>
                          <Zap className="h-3 w-3 fill-current text-primary" />
                          <span>Priority Score: {req.priorityScore || 50}/100</span>
                        </div>
                      </div>

                      {/* Complete Structured Patient & Clinical Details matching requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 p-4 bg-white rounded-2xl border border-gray-100/50 shadow-xs">
                        <div className="space-y-1">
                          <div className="flex items-start text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px] mt-0.5">Hospital:</span>
                            <span className="text-gray-900 font-black text-xs">{req.hospitalName}</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Patient:</span>
                            <span className="text-gray-900 font-black text-xs">{req.patientName || 'N/A'}</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Age & Dept:</span>
                            <span className="text-gray-800 font-bold text-xs">{req.patientAge ? `${req.patientAge} Years` : 'N/A'} • {req.department || 'N/A'}</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Doctor In Charge:</span>
                            <span className="text-gray-800 font-bold text-xs">{req.doctorInCharge || 'N/A'}</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-start text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px] mt-0.5">Medical Reason:</span>
                            <span className="text-gray-800 font-bold text-xs leading-tight">{req.medicalReason || 'N/A'}</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Blood Group:</span>
                            <span className="px-2 py-0.5 bg-red-50 text-red-650 font-black text-xs rounded-md border border-red-100">{req.bloodGroup}</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Units Needed:</span>
                            <span className="text-gray-950 font-black text-xs bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md">{req.units} Units</span>
                          </div>
                          <div className="flex items-center text-[11px]">
                            <span className="w-24 text-gray-400 font-bold shrink-0 uppercase tracking-wider text-[9px]">Date Needed:</span>
                            <span className="text-red-650 font-black text-xs">{req.requiredBy || 'Immediate'}</span>
                          </div>
                        </div>
                      </div>

                      {req.notes && (
                        <div className="p-3 bg-white/50 rounded-2xl border border-gray-100 text-[10px] text-gray-500 italic">
                          "Additional Note: {req.notes}"
                        </div>
                      )}

                      {/* 🚚 Visual Blood Dispatch Tracking Stepper */}
                      <div className="pt-3 border-t border-gray-150">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Central Blood Dispatch Timeline</span>
                          <span className="text-[9px] bg-gray-900 text-white px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                            Status: {currentStatus}
                          </span>
                        </div>
                        <div className="grid grid-cols-6 gap-1 text-center py-2 relative scrollbar-none overflow-x-auto">
                          {stages.map((stage, sIdx) => {
                            const isCurrent = stage === currentStatus || (stage === 'In Transit' && currentStatus === 'In Transit');
                            const targetIdx = stages.indexOf(currentStatus);
                            const isDone = sIdx < targetIdx || (currentStatus === 'Completed' ? true : false);

                            let stageColor = 'bg-gray-100 text-gray-400 border-gray-100';
                            if (isCurrent) stageColor = 'bg-red-600 text-white border-red-600 ring-2 ring-red-100 font-extrabold';
                            else if (isDone) stageColor = 'bg-green-600 text-white border-green-600';

                            let stageLabel = stage;
                            if (stage === 'Pending Review') stageLabel = 'Review';
                            if (stage === 'Blood Reserved') stageLabel = 'Reserved';
                            if (stage === 'In Transit') stageLabel = 'Transit';

                            return (
                              <div key={stage} className="flex flex-col items-center gap-1 min-w-[50px]">
                                <div className={`h-5 w-5 rounded-full border flex items-center justify-center font-bold text-[8px] ${stageColor}`}>
                                  {isDone && !isCurrent ? '✓' : sIdx + 1}
                                </div>
                                <span className={`text-[8px] font-bold tracking-tight ${isCurrent ? 'text-red-600 font-black' : isDone ? 'text-green-650' : 'text-gray-400'}`}>
                                  {stageLabel}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 px-6 h-48 flex flex-col justify-center items-center bg-gray-50 rounded-3xl border border-gray-100/50">
                <p className="text-sm font-bold text-gray-400">No active urgent supply requests registered.</p>
                <button 
                  onClick={() => setIsUrgentModalOpen(true)}
                  className="mt-3 text-xs font-black text-primary uppercase tracking-wider hover:underline"
                >
                  Create Instant Request +
                </button>
              </div>
            )}
          </div>

          {/* 🚚 Blood Delivery & Traceability Center */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                   <Truck className="h-6 w-6 text-primary" />
                   Traceability Center
                </h3>
             </div>
             <div className="space-y-6">
                {traceability.map((track) => (
                  <div key={track.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                     <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                        <div className="flex items-center gap-3">
                           <div className="p-2 bg-white rounded-xl">
                              <Droplets className="h-4 w-4 text-primary" />
                           </div>
                           <div>
                              <p className="text-sm font-bold text-gray-900">{track.item}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{track.id} • {track.vehicle}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-xs font-bold text-primary">{track.status}</p>
                           <p className="text-[10px] text-gray-400 font-bold">ETA: {track.eta}</p>
                        </div>
                     </div>
                     <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${track.progress}%` }}
                           transition={{ duration: 1, ease: "easeOut" }}
                           className="h-full bg-primary rounded-full" 
                        />
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* 🧬 Rare Donor Registry */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2">
                   <Heart className="h-6 w-6 text-primary" />
                   Rare Donor Registry (O−, AB−)
                </h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {rareDonors.map((donor) => {
                  const activeRequest = transferRequests.find(tr => tr.donorId === donor.id && tr.status !== 'Completed');
                  return (
                    <div key={donor.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary/20 transition-all">
                       <div className="flex justify-between items-start mb-4">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">{donor.name[0]}</div>
                          <div className="flex flex-col items-end gap-1">
                            <span className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 bg-green-100 text-green-600 rounded-full">{donor.status}</span>
                            {activeRequest && (
                              <span className="text-[7px] font-black uppercase tracking-tighter text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-100">
                                Awaiting Donor Response
                              </span>
                            )}
                          </div>
                       </div>
                       <h4 className="font-bold text-gray-900 mb-1">{donor.name}</h4>
                       <p className="text-[10px] text-gray-400 font-bold mb-4">{donor.location} • Last: {donor.lastDonation} • Group: {donor.group}</p>
                       <button 
                         disabled={!!activeRequest}
                         onClick={() => {
                           setSelectedDonor(donor);
                           setIsTransferModalOpen(true);
                         }}
                         className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                           activeRequest 
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                         }`}
                       >
                         {activeRequest ? 'Request Sent' : 'Request Transfer'}
                       </button>
                    </div>
                  );
                })}
             </div>

             {/* Active Transfers Tracker */}
             {transferRequests.length > 0 && (
               <div className="mt-8 pt-8 border-t border-gray-100">
                 <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider flex items-center gap-2">
                   <Zap className="h-4 w-4 text-primary animate-pulse" />
                   Rare Transfer Real-time Tracker
                 </h4>
                 <div className="space-y-6">
                   {transferRequests.map(tr => (
                     <div key={tr.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 relative overflow-hidden">
                       <div className="flex items-center justify-between mb-6">
                         <div className="flex items-center gap-3">
                           <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-primary font-black border border-gray-100 shadow-sm">
                             {tr.donorBloodGroup}
                           </div>
                           <div>
                             <p className="text-sm font-bold text-gray-900">{tr.donorName}</p>
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider italic">ID: #{tr.id.slice(0, 8)}</p>
                           </div>
                         </div>
                         <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-tight ${
                           tr.status === 'Completed' || tr.status === 'Admin Approved' ? 'bg-green-100 text-green-600' :
                           tr.status === 'Declined by Donor' ? 'bg-red-100 text-red-600' :
                           'bg-blue-100 text-blue-600'
                         }`}>
                           {tr.status}
                         </span>
                       </div>

                       {/* Progress Steps */}
                       <div className="flex justify-between relative">
                         {['Requested', 'Accepted', 'Lab Verified', 'Dispatched'].map((step, idx) => {
                           const steps = ['Pending Donor Response', 'Accepted by Donor', 'Lab Verified', 'Admin Approved', 'Completed'];
                           const currentIdx = steps.indexOf(tr.status);
                           const isActive = idx <= currentIdx || tr.status === 'Completed';
                           const isDeclined = tr.status === 'Declined by Donor';
                           
                           return (
                             <div key={step} className="flex flex-col items-center gap-1.5 w-1/4">
                               <div className={`h-1.5 w-full rounded-full transition-all duration-500 ${
                                 isDeclined && idx > 0 ? 'bg-red-100' : (isActive ? 'bg-primary' : 'bg-gray-200')
                               }`} />
                               <span className={`text-[8px] font-bold uppercase tracking-tighter text-center leading-none ${
                                 isActive ? 'text-gray-900' : 'text-gray-400'
                               }`}>
                                 {step}
                               </span>
                             </div>
                           );
                         })}
                       </div>

                       {tr.status === 'Admin Approved' || tr.status === 'Completed' ? (
                         <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-green-600 animate-in fade-in slide-in-from-bottom-2">
                           <ShieldCheck className="h-4 w-4" />
                           <span className="text-[10px] font-black uppercase">Authorized for immediate dispatch</span>
                         </div>
                       ) : tr.status === 'Declined by Donor' ? (
                         <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-red-600">
                           <XCircle className="h-4 w-4" />
                           <span className="text-[10px] font-black uppercase tracking-tight">Request declined by donor</span>
                         </div>
                       ) : null}
                     </div>
                   ))}
                 </div>
               </div>
             )}
          </div>

          {/* Laboratory Verification Summary */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Microscope className="h-6 w-6 text-primary" />
                Laboratory Verification Summary
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pending Testing</p>
                 <p className="text-2xl font-black text-gray-900">{labStats?.pendingTests || 0}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                 <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Approved Units</p>
                 <p className="text-2xl font-black text-green-700">{labStats?.approvedUnits || 0}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                 <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Rejected Units</p>
                 <p className="text-2xl font-black text-red-700">{labStats?.rejectedUnits || 0}</p>
              </div>
            </div>
          </div>

          <div id="analytics" className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" />
                Recent Donor Matches
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm" placeholder="Search by name or group" />
              </div>
            </div>
            <div className="space-y-4">
              {donorMatches.map((donor) => (
                <div key={donor.name} className="flex flex-wrap items-center justify-between p-4 bg-white border border-gray-50 rounded-2xl hover:border-primary/20 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">{donor.name[0]}</div>
                    <div>
                      <h4 className="font-bold text-gray-900">{donor.name}</h4>
                      <p className="text-xs text-gray-400">{donor.distance} away</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <span className="text-xl font-black text-gray-900">{donor.group}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedDonor(donor)}
                      className="btn-primary text-xs py-2"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 📊 Hospital Performance Metrics */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-primary" />
                Hospital Performance Metrics
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Avg Response Time', value: performance?.responseTime || '--', icon: Clock },
                  { label: 'Fulfillment Rate', value: `${performance?.fulfillmentRate}%` || '--', icon: CheckCircle },
                  { label: 'Efficiency Score', value: performance?.efficiencyScore || '--', icon: TrendingUp },
                ].map((stat) => (
                  <div key={stat.label} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 text-center">
                     <stat.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                     <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-8">
          {/* Hospital Membership Widget */}
          <div className="bg-gradient-to-br from-neutral-900 to-zinc-800 text-white p-8 rounded-[2.5rem] relative overflow-hidden shadow-xl border border-neutral-700/30">
            {/* Subtle light effect */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl" />
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/15 rounded-xl border border-white/10 shrink-0">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wide">Facility Plan</h3>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-0.5">Active Membership</p>
                </div>
              </div>
              <span className="text-[9px] uppercase font-black tracking-widest bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-2.5 py-0.5 rounded-full">
                {user?.subscription?.planId ? `${user.subscription.planId.replace('-', ' ')}` : 'Clinic Plan'}
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div>
                  <p className="text-[9px] text-zinc-400 uppercase font-black tracking-wider">Monthly Price</p>
                  <p className="text-xl font-bold mt-1 text-white font-mono leading-none">
                    ₹{(user?.subscription?.price || 4999).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-zinc-400 uppercase font-black tracking-widest font-sans">Renewal Date</p>
                  <p className="text-[10px] font-bold text-white mt-1 leading-none font-mono">
                    {user?.subscription?.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-[9px] text-zinc-400 uppercase font-bold tracking-widest mb-2.5">Enabled Capabilities</p>
                <div className="flex flex-wrap gap-1.5">
                  {(user?.subscription?.planId === 'network' ? [
                    'Multi-Branch', 'Demand Forecast', 'Priority Support', 'Blood Inventory'
                  ] : user?.subscription?.planId === 'hospital' ? [
                    'Rare Donor Registry', 'Priority Match', 'Advanced Analytics', 'Usage Reports'
                  ] : [
                    'Basic Analytics', 'Inventory Matching', 'Emergency Broadcasts', 'Lab Reports'
                  ]).map(capability => (
                    <span key={capability} className="text-[9px] bg-white/5 text-zinc-300 border border-white/10 px-2.5 py-0.5 rounded font-bold uppercase tracking-wide">
                      {capability}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Verification Widget */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Verification Center</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">LifeLink Trust Network</p>
              </div>
            </div>

            {verification?.verificationStatus === 'verified' && (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-black text-green-800 uppercase tracking-wide">VERIFIED FACILITY</h4>
                    <p className="text-[11px] text-green-700 font-medium leading-relaxed mt-1">
                      Your hospital registry, medical authorization certificate, and regulatory credentials have been active and approved by central compliance.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-[10px] font-bold text-gray-400 space-y-1">
                  <p>CERTIFICATE ID: <span className="text-gray-900 font-mono">VAL-{String(user?.id).toUpperCase()}</span></p>
                  <p>LICENSE: <span className="text-gray-900 font-mono">{verification?.verificationDetails?.licenseNumber || 'Verified License'}</span></p>
                  {verification?.verificationDetails?.approvedAt && (
                    <p>REGISTERED: <span className="text-gray-900">{new Date(verification.verificationDetails.approvedAt).toLocaleDateString()}</span></p>
                  )}
                </div>
              </div>
            )}

            {verification?.verificationStatus === 'pending' && (
              <div className="space-y-4">
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
                  <Clock className="h-5 w-5 text-amber-600 mt-0.5 shrink-0 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-black text-amber-800 uppercase tracking-wide">VERIFICATION PENDING</h4>
                    <p className="text-[11px] text-amber-700 leading-relaxed mt-1">
                      Our administrative board is currently auditing your submitted licensing and medical certification credentials.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-[10px] font-bold text-gray-400 space-y-1">
                  <p>SUBMITTED: <span className="text-gray-900">{verification?.verificationDetails?.submittedAt ? new Date(verification.verificationDetails.submittedAt).toLocaleDateString() : 'Today'}</span></p>
                  <p>AUDIT GROUP: <span className="text-gray-900 font-mono uppercase">LifeLink Compliance</span></p>
                </div>
              </div>
            )}

            {verification?.verificationStatus === 'rejected' && (
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-black text-red-800 uppercase tracking-wide">CREDENTIALS REJECTED</h4>
                    <p className="text-[11px] text-red-700 leading-relaxed mt-1 font-medium">
                      Rejection Reason: <span className="font-bold">"{verification?.verificationDetails?.rejectionReason || 'Details do not match standard regulatory profiles.'}"</span>
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsVerifyModalOpen(true)}
                  className="w-full py-3 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700 transition-colors shadow-md shadow-red-600/15"
                >
                  Re-submit Credentials
                </button>
              </div>
            )}

            {(!verification || verification?.verificationStatus === 'unverified') && (
              <div className="space-y-3">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Your medical facility is currently operating with unverified status. Submit your regulatory medical board license & facility accreditation to receive the verified LifeLink badge.
                </p>
                <button 
                  onClick={() => setIsVerifyModalOpen(true)}
                  className="w-full py-3 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/95 transition-all shadow-md shadow-primary/10"
                >
                  Verify Credentials
                </button>
              </div>
            )}
          </div>

          <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 font-primary text-center">Quick Actions</h3>
            <div className="space-y-4">
              <button 
                onClick={() => setIsCampModalOpen(true)}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-primary hover:text-white transition-all group font-bold text-sm"
              >
                <div className="flex items-center gap-3">
                  <Activity className="h-5 w-5 text-primary group-hover:text-white" />
                  Schedule Drive
                </div>
                <ChevronRight className="h-4 w-4" />
              </button>
              <button 
                onClick={() => document.getElementById('analytics')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-primary hover:text-white transition-all group font-bold text-sm"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary group-hover:text-white" />
                  Donor Analytics
                </div>
                <ChevronRight className="h-4 w-4" />
              </button>
              <button 
                onClick={() => alert('Opening Notification Center...')}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-primary hover:text-white transition-all group font-bold text-sm"
              >
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-primary group-hover:text-white" />
                  Notifications
                </div>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 💡 AI Recommendations */}
          <div className="bg-gray-50 border border-gray-100 p-8 rounded-[2.5rem]">
             <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-primary" />
                AI Recommendations
             </h3>
             <div className="space-y-4">
                <div className="p-4 bg-white rounded-2xl border border-gray-100 flex gap-3">
                   <div className="p-2 bg-red-50 rounded-lg h-fit"><AlertTriangle className="h-4 w-4 text-red-500" /></div>
                   <p className="text-xs text-gray-600 leading-relaxed"><span className="font-bold">Shortage Forecast:</span> O- expected to reach 0 units within 24h. Request resupply from central hub.</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-gray-100 flex gap-3">
                   <div className="p-2 bg-amber-50 rounded-lg h-fit"><Clock className="h-4 w-4 text-amber-500" /></div>
                   <p className="text-xs text-gray-600 leading-relaxed"><span className="font-bold">Expiry Warning:</span> 3 units of B+ expiring soon. Prioritize for scheduled elective surgeries.</p>
                </div>
             </div>
          </div>

          {/* Expiring Soon Panel */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                <Clock className="h-5 w-5 text-amber-500" />
                Expiring Soon (Unit Tracker)
             </h3>
             <div className="space-y-4">
                {stats?.expiringSoon.length > 0 ? (
                  stats.expiringSoon.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                       <div>
                          <span className="font-black text-gray-900 block">{item.group}</span>
                          <span className="text-[10px] text-gray-400 font-bold block">{item.donor}</span>
                       </div>
                       <div className="text-right">
                          <span className="text-xs font-bold text-amber-600 block">In {item.daysLeft} d</span>
                          <div className="w-12 h-1 bg-amber-200 rounded-full mt-1 overflow-hidden">
                             <div className="h-full bg-amber-500" style={{ width: `${(1 - item.daysLeft/35)*100}%` }} />
                          </div>
                       </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">No units expiring within 7 days.</p>
                )}
             </div>
          </div>

          {/* Predicted Demand Card */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                Predicted Demand (7D)
             </h3>
             <div className="space-y-4">
                {stats?.predictions.map((pred: any) => (
                  <div key={pred.group} className="flex items-center justify-between p-3 bg-blue-50/30 rounded-xl border border-blue-100/30">
                     <div className="flex items-center gap-2">
                        <span className="font-black text-gray-900">{pred.group}</span>
                        {pred.priority === 'High' && (
                          <span className="bg-red-100 text-red-600 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">High Priority</span>
                        )}
                     </div>
                     <span className="text-xs font-bold text-blue-600">{pred.units} units</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:scale-175"><Droplets className="h-20 w-20" /></div>
            <h3 className="font-bold mb-4 relative z-10">Regional Analytics</h3>
            <div className="space-y-6 relative z-10">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                  <span className="text-gray-400">Demand Volume</span>
                  <span>78%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[78%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                  <span className="text-gray-400">Response Rate</span>
                  <span>42%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[42%]" />
                </div>
              </div>
            </div>
            <p className="mt-8 text-xs text-gray-500 leading-relaxed italic relative z-10">
              "Your regional response rate is 12% lower than the weekly average. Consider hosting a community camp."
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      
      {/* 🚨 Urgent Request Modal */}
      <Modal 
        isOpen={isUrgentModalOpen} 
        onClose={() => setIsUrgentModalOpen(false)} 
        title="Post Urgent Blood Request"
      >
        <form onSubmit={handleUrgentRequest} className="space-y-6">
          <div className="space-y-4">
            {/* Hospital Identification (Auto-filled) */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Hospital Name (Auto-filled)</label>
                <input readOnly value={user?.name || 'Manipal Hospital, Bengaluru'} className="w-full h-11 px-4 bg-gray-100 rounded-xl border border-gray-100 text-gray-500 cursor-not-allowed text-xs font-semibold" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Hospital ID (Auto-filled)</label>
                <input readOnly value={`LL-HOS-${user?.id || 2}`} className="w-full h-11 px-4 bg-gray-100 rounded-xl border border-gray-100 text-gray-500 cursor-not-allowed text-xs font-mono font-semibold" />
              </div>
            </div>

            {/* Patient Information */}
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Patient Name</label>
                <input name="patientName" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="Full name of patient" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Patient Age</label>
                <input name="patientAge" type="number" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="Age" />
              </div>
            </div>

            {/* Clinical Assignments */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Department</label>
                <input name="department" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="e.g. Cardiology" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Doctor In Charge</label>
                <input name="doctorInCharge" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="Dr. Priya Sharma" />
              </div>
            </div>

            {/* Medical Reason / Diagnosis */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Medical Reason / Diagnosis</label>
              <input name="medicalReason" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="e.g. Emergency Bypass Surgery" />
            </div>

            {/* Blood Needs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Blood Group Required</label>
                <select name="bloodGroup" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs font-semibold">
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Units Required</label>
                <input name="units" type="number" required defaultValue="1" className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" />
              </div>
            </div>

            {/* Scheduling & Contact */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Priority Level</label>
                <select name="priority" className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs font-semibold">
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Required Before (Date & Time)</label>
                <input name="requiredBy" type="text" required className="w-full h-11 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs" placeholder="e.g. 06 June 2026, 8:00 PM" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Additional Notes</label>
              <textarea name="notes" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 h-16 text-xs" placeholder="Any specific requirements..."></textarea>
            </div>
          </div>
          <div className="flex gap-4">
            <button type="button" onClick={() => setIsUrgentModalOpen(false)} className="flex-1 py-3 bg-gray-100 text-gray-650 rounded-2xl font-bold hover:bg-gray-200 text-xs transition-all">Cancel</button>
            <button type="submit" className="flex-[2] py-3 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary/95 text-xs uppercase tracking-wider transition-all">Submit Request</button>
          </div>
        </form>
      </Modal>

      {/* 🧬 Transfer Request Modal */}
      <Modal 
        isOpen={isTransferModalOpen} 
        onClose={() => setIsTransferModalOpen(false)} 
        title="Request Rare Blood Transfer"
      >
        <form onSubmit={handleTransferRequest} className="space-y-6">
          <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 mb-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center text-primary font-black text-xl border border-primary/20">
                {selectedDonor?.group}
              </div>
              <div>
                <p className="text-sm font-black text-gray-900">{selectedDonor?.name}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{selectedDonor?.location} • Last Donated: {selectedDonor?.lastDonation}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Requesting Hospital</label>
              <input readOnly value={user?.name || 'Manipal Hospital, Bengaluru'} className="w-full h-12 px-4 bg-gray-100 rounded-xl border border-gray-100 text-gray-500 cursor-not-allowed" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Units Requested</label>
                <input name="unitsRequested" type="number" required defaultValue="1" className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Priority Level</label>
                <select name="priority" className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100">
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Additional Notes</label>
              <textarea name="notes" className="w-full p-4 bg-gray-50 rounded-xl border border-gray-100 h-24" placeholder="Reason for transfer and special instructions..."></textarea>
            </div>
          </div>
          
          <div className="flex gap-4 pt-4">
            <button type="button" onClick={() => setIsTransferModalOpen(false)} className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all">Cancel</button>
            <button type="submit" className="flex-[2] py-4 bg-gray-900 text-white rounded-2xl font-black shadow-lg shadow-gray-900/20 hover:bg-gray-800 transition-all">Send Transfer Request</button>
          </div>
        </form>
      </Modal>

      {/* 📦 Stock Management Modal */}
      <Modal 
        isOpen={isStockModalOpen} 
        onClose={() => setIsStockModalOpen(false)} 
        title="Manage Inventory"
      >
        <form onSubmit={handleManageStock} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Blood Group</label>
            <select name="bloodGroup" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100">
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Action</label>
              <select name="action" className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100">
                <option value="add">Add Units</option>
                <option value="remove">Remove Units</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Units</label>
              <input name="units" type="number" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" placeholder="Units count" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Expiry Date (for Addition)</label>
            <input name="expiryDate" type="date" className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" />
          </div>
          <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black hover:bg-gray-800 transition-all">Update Inventory</button>
        </form>
      </Modal>

      {/* 👤 Donor Profile Modal */}
      <Modal 
        isOpen={!!selectedDonor} 
        onClose={() => setSelectedDonor(null)} 
        title="Donor Information"
      >
        {selectedDonor && (
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center text-3xl font-black text-gray-400">{selectedDonor.name[0]}</div>
              <div>
                <h3 className="text-2xl font-black text-gray-900">{selectedDonor.name}</h3>
                <p className="text-primary font-bold text-xl">{selectedDonor.group}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="h-3 w-3" /> {selectedDonor.distance} away • Bengaluru</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => window.location.href=`tel:${selectedDonor.phone}`} className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors border border-gray-100">
                 <Phone className="h-5 w-5 text-gray-600" />
                 <span className="font-bold text-gray-700">Call Now</span>
              </button>
              <button 
                onClick={() => alert(`Sending invitation to ${selectedDonor.email}`)}
                className="flex items-center justify-center gap-2 p-4 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                 <Bell className="h-5 w-5" />
                 <span className="font-bold">Invite</span>
              </button>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Medical Verification</h4>
              <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3">
                 <ShieldCheck className="h-5 w-5 text-green-500" />
                 <span className="text-sm font-bold text-green-700">Verified & Eligible to donate</span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 📅 Schedule Drive Modal */}
      <Modal
        isOpen={isCampModalOpen}
        onClose={() => setIsCampModalOpen(false)}
        title="Schedule Blood Drive"
      >
        <form onSubmit={(e) => { e.preventDefault(); alert('Blood Drive Scheduled! Donors will be notified.'); setIsCampModalOpen(false); }} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Camp Name</label>
            <input required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" placeholder="e.g., Summer Blood Drive 2026" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Start Date</label>
              <input type="date" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" />
            </div>
            <div>
               <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Target Units</label>
               <input type="number" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" placeholder="e.g. 50" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Location</label>
            <input required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100" placeholder="Bengaluru East Campus" />
          </div>
          <button type="submit" className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">Launch Blood Drive</button>
        </form>
      </Modal>

      {/* 🛡️ Verify Credentials Modal */}
      <Modal 
        isOpen={isVerifyModalOpen} 
        onClose={() => setIsVerifyModalOpen(false)} 
        title="Submit Facility Credentials"
      >
        <form onSubmit={handleVerifySubmit} className="space-y-6">
          <p className="text-xs text-gray-500 leading-relaxed">
            Please provide official licensing and medical accreditation credentials. Our compliance team will audit the submitted documents within 10-15 minutes.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Medical Regulatory License Number</label>
              <input 
                name="licenseNumber" 
                required 
                defaultValue={user?.license || ''}
                className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-sm outline-none font-medium text-gray-850" 
                placeholder="e.g. HOS-KA-12345" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Accreditation Body</label>
                <select name="accreditation" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs font-medium text-gray-800">
                  <option value="NABH accredited">NABH Accredited</option>
                  <option value="NABL accredited">NABL Accredited</option>
                  <option value="State Medical Council Approval">State Council Approval</option>
                  <option value="ISO-9001 Council Regulatory">ISO-9001 Regulatory</option>
                  <option value="Central Health Ministry License">Central Govt Approval</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Facility Classification</label>
                <select name="facilityType" required className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs font-medium text-gray-800">
                  <option value="Hospital">Multi-specialty Hospital</option>
                  <option value="Storage">Blood Bank & Storage Hub</option>
                  <option value="Clinic">Specialized Trauma Center</option>
                  <option value="Research">Clinical Research & Lab</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Authorized Officer Name</label>
                <input 
                  name="contactPerson" 
                  required 
                  className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs outline-none font-medium text-gray-800" 
                  placeholder="Full Name" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Proof of Licensing</label>
                <input 
                  name="certificateName" 
                  required 
                  className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-xs outline-none font-medium text-gray-800" 
                  placeholder="e.g. medical_license_scan.pdf" 
                  defaultValue="medical_licensing_authorization.pdf"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Remarks / Verification Notes</label>
              <textarea 
                name="notes" 
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-100 h-20 text-xs outline-none focus:border-primary/20 text-gray-800" 
                placeholder="Details of facility, registration history, or speed up remarks..."
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={() => setIsVerifyModalOpen(false)} className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all text-xs">Cancel</button>
            <button type="submit" className="flex-[2] py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all text-xs">Submit to Compliance Panel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
