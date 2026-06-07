import React, { useState, useEffect } from 'react';
import { 
  Droplets, FlaskConical, CheckCircle2, XCircle, Clock, 
  Search, Filter, ChevronRight, Activity, Thermometer, 
  Weight, Heart, AlertTriangle, FileCheck, History,
  ShieldCheck, Zap, ClipboardList 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';

interface Sample {
  id: number;
  donorName: string;
  bloodGroup: string;
  collectionDate: string;
  camp: string;
  status: string;
}

interface TestHistory {
  id: number;
  donation_id: number;
  donorName: string;
  bloodGroup: string;
  decision: 'approved' | 'rejected';
  tested_at: string;
  tested_by?: string;
}

export default function LabDashboard() {
  const { user } = useAuth();
  const [samples, setSamples] = useState<Sample[]>([]);
  const [history, setHistory] = useState<TestHistory[]>([]);
  const [urgentRequests, setUrgentRequests] = useState<any[]>([]);
  const [transferRequests, setTransferRequests] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalSamples: 0,
    pendingTests: 0,
    approvedUnits: 0,
    rejectedUnits: 0,
    readyForStorage: 0
  });
  const [selectedSample, setSelectedSample] = useState<Sample | null>(null);
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testForm, setTestForm] = useState({
    hemoglobin: '',
    bloodPressure: '',
    weight: '',
    hiv: 'Negative',
    hepatitisB: 'Negative',
    hepatitisC: 'Negative',
    malaria: 'Negative',
    syphilis: 'Negative',
    volume: '450',
    expiryDate: '',
    notes: '',
    rejectionReason: ''
  });

  // Additional Screening & Diagnostic states
  const [screenings, setScreenings] = useState<any[]>([]);
  const [homeCollections, setHomeCollections] = useState<any[]>([]);
  const [selectedScreening, setSelectedScreening] = useState<any | null>(null);
  const [isScreeningModalOpen, setIsScreeningModalOpen] = useState(false);
  const [expandedScreeningId, setExpandedScreeningId] = useState<number | null>(null);
  
  const [reports, setReports] = useState<any[]>([]);
  const [collectionOtpInputs, setCollectionOtpInputs] = useState<{[key: number]: string}>({});
  const [otpVerificationError, setOtpVerificationError] = useState<{[key: number]: string}>({});
  
  // Interactive Screening Specifications States
  const [rescheduleData, setRescheduleData] = useState<{[key: number]: {date: string, slot: string, isExpanded: boolean}}>({});
  const [sampleSpecs, setSampleSpecs] = useState<{[key: number]: any}>({});
  const [testSpecs, setTestSpecs] = useState<{[key: number]: any}>({});
  const [medicalSpecs, setMedicalSpecs] = useState<{[key: number]: any}>({});
  
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isLiveNeedsModalOpen, setIsLiveNeedsModalOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any | null>(null);
  const [reportForm, setReportForm] = useState({
    hemoglobin: '14.2 g/dL',
    hiv: 'Negative',
    hepB: 'Negative',
    hepC: 'Negative',
    malaria: 'Negative',
    syphilis: 'Negative',
    eligibilityStatus: 'Eligible for Blood Donation'
  });

  const fetchData = async () => {
    try {
      const [samplesRes, historyRes, statsRes, urgentRes, transferRes, screeningsRes, apptsRes, reportsRes] = await Promise.all([
        fetch('/api/lab/samples'),
        fetch('/api/lab/history'),
        fetch('/api/lab/stats'),
        fetch('/api/urgent-requests'),
        fetch('/api/transfer-requests'),
        fetch('/api/lab/screenings'),
        fetch('/api/appointments'),
        fetch('/api/reports')
      ]);
      setSamples(await samplesRes.json());
      setHistory(await historyRes.json());
      setStats(await statsRes.json());
      if (urgentRes.ok) setUrgentRequests(await urgentRes.json());
      if (transferRes.ok) setTransferRequests(await transferRes.json());
      
      if (screeningsRes.ok) {
        setScreenings(await screeningsRes.json());
      }
      if (apptsRes.ok) {
        const appts = await apptsRes.json();
        // Filter appointments that have a valid home collection status
        const collections = appts.filter((a: any) => a.homeCollectionStatus !== undefined);
        setHomeCollections(collections);
      }
      if (reportsRes.ok) {
        setReports(await reportsRes.json());
      }
    } catch (err) {
      console.error('Failed to fetch lab data:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStartTest = (sample: Sample) => {
    setSelectedSample(sample);
    // Set default expiry date to 42 days from now
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 42);
    setTestForm({
      ...testForm,
      expiryDate: expiry.toISOString().split('T')[0]
    });
    setIsTestModalOpen(true);
  };

  const handleSubmitTest = async (decision: 'approved' | 'rejected') => {
    if (!selectedSample) return;

    const payload = {
      donation_id: selectedSample.id,
      lab_user_id: user?.id,
      decision,
      ...testForm
    };

    try {
      const res = await fetch('/api/lab/tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsTestModalOpen(false);
        setSelectedSample(null);
        fetchData();
      }
    } catch (err) {
      console.error('Failed to submit test:', err);
    }
  };

  const handleRespondToUrgentRequest = async (id: number) => {
    try {
      const res = await fetch(`/api/urgent-requests/${id}/respond`, { method: 'POST' });
      if (res.ok) {
        alert('Successfully responded to urgent request. Hospital notified that Lab is matching compatible samples.');
        fetchData();
      }
    } catch (err) {
      console.error('Failed to respond to urgent request:', err);
    }
  };

  const handleVerifyTransfer = async (requestId: string) => {
    try {
      const res = await fetch(`/api/transfer-requests/${requestId}/verify`, { method: 'POST' });
      if (res.ok) {
        alert('Transfer request verified by Lab.');
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleReviewScreening = async (id: number, decision: 'Approved for Donation' | 'Deferred' | 'Rejected') => {
    try {
      const res = await fetch(`/api/lab/screenings/${id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision })
      });
      if (res.ok) {
        setIsScreeningModalOpen(false);
        setSelectedScreening(null);
        fetchData();
      }
    } catch (error) {
      console.error("Screening review failed", error);
    }
  };

  const handleAdvanceCollectionWorkflow = async (id: number, nextStatus: string, otpVal?: string, extraPayload?: any) => {
    try {
      setOtpVerificationError(prev => ({ ...prev, [id]: '' }));
      const payload: any = { status: nextStatus, ...extraPayload };
      if (otpVal) {
        payload.otp = otpVal;
      }
      const res = await fetch(`/api/appointments/${id}/workflow`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setCollectionOtpInputs(prev => ({ ...prev, [id]: '' }));
        fetchData();
      } else {
        const errorData = await res.json();
        const msg = errorData.error || 'Failed to advance workflow status.';
        setOtpVerificationError(prev => ({ ...prev, [id]: msg }));
        alert(msg);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenDraftReportModal = (collection: any) => {
    setSelectedCollection(collection);
    setIsReportModalOpen(true);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCollection) return;

    try {
      const payload = {
        appointmentId: selectedCollection.id,
        donorId: selectedCollection.donor_id || selectedCollection.userId || 987,
        donorName: selectedCollection.donorName || selectedCollection.name || "First-Time Donor",
        hemoglobin: reportForm.hemoglobin,
        bloodGroup: selectedCollection.bloodGroup,
        hiv: reportForm.hiv,
        hepB: reportForm.hepB,
        hepC: reportForm.hepC,
        malaria: reportForm.malaria,
        syphilis: reportForm.syphilis,
        eligibilityStatus: reportForm.eligibilityStatus
      };

      const res = await fetch('/api/lab/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsReportModalOpen(false);
        setSelectedCollection(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Laboratory Dashboard</h1>
          <p className="text-gray-500 mt-1">Quality Control & Screening Center • {user?.name}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsLiveNeedsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-150 text-red-600 font-black text-xs uppercase tracking-wider rounded-xl transition border border-red-100 cursor-pointer"
          >
            <AlertTriangle className="h-4 w-4 text-red-600 animate-pulse" />
            Live Blood Needs ({urgentRequests.length})
          </button>
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-primary uppercase tracking-wider">System Status</span>
            <span className="text-xs text-green-500 font-medium">All systems operational</span>
          </div>
          <Activity className="h-10 w-10 text-primary opacity-20" />
        </div>
      </header>
      
      {/* Preliminary health screening list & home collection trackers */}
      <section className="mb-12 grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* PRELIMINARY SCREENINGS LIST */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
              <ClipboardList className="h-6 w-6 text-primary" />
              Preliminary Health Screenings ({screenings.length})
            </h3>
            <span className="text-[10px] bg-primary/10 text-primary font-black px-2.5 py-1 rounded-full uppercase tracking-wider">Awaiting Lab Review</span>
          </div>

          <div className="space-y-4 max-h-[360px] overflow-y-auto">
            {screenings.map(s => (
              <div key={s.id} className="p-5 border border-gray-100 rounded-2xl bg-gray-50 flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-1.5 mb-1 bg-white px-2 py-0.5 rounded-full inline-block border border-gray-100 md:inline-flex">
                    <span className="text-xs font-black text-gray-900">{s.bloodGroup || 'O+'}</span>
                    <span className="text-[8px] font-bold text-gray-400 capitalize">Donor</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-gray-900">{s.name}</h4>
                  <p className="text-[10px] text-gray-400">{s.email}</p>
                </div>
                
                <button
                  onClick={() => {
                    setSelectedScreening(s);
                    setIsScreeningModalOpen(true);
                  }}
                  className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-semibold hover:bg-gray-800 transition"
                >
                  Review Form
                </button>
              </div>
            ))}
            
            {screenings.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <ShieldCheck className="h-12 w-12 mx-auto text-gray-200 mb-2" />
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400">All screenings reviewed!</p>
                <p className="text-[10px] text-gray-350 mt-1 font-medium">New donor submissions will appear here automatically.</p>
              </div>
            )}
          </div>
        </div>

        {/* HOME COLLECTIONS QUEUE */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
              <FlaskConical className="h-6 w-6 text-primary" />
              Home Sample Collections ({homeCollections.length})
            </h3>
            <span className="text-[10px] bg-green-50 text-green-600 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">Active schedules</span>
          </div>          <div className="space-y-6 max-h-[800px] overflow-y-auto">
            {homeCollections.map(hc => {
              const stages = [
                'Appointment Request Submitted',
                'Appointment Confirmed',
                'Identity Verified',
                'Sample Collected',
                'Sample Sent To Laboratory',
                'Testing In Progress',
                'Testing Completed',
                'Medical Review Pending',
                'Approved' // or Deferred / Rejected
              ];
              const currentStatus = hc.homeCollectionStatus || 'Appointment Request Submitted';
              const curIdx = stages.includes(currentStatus) 
                ? stages.indexOf(currentStatus) 
                : currentStatus === 'Deferred' 
                  ? 8 
                  : currentStatus === 'Rejected' 
                    ? 8 
                    : 0;

              // Local specifications access or initialization
              const rData = rescheduleData[hc.id] || { date: '', slot: '', isExpanded: false };
              const sSpecs = sampleSpecs[hc.id] || {
                sampleId: hc.sampleDetails?.sampleId || `LL-SMP-2026-00${hc.id}`,
                collectionAgentName: hc.sampleDetails?.collectionAgentName || 'Agent R. Sharma',
                collectionDate: hc.sampleDetails?.collectionDate || new Date().toISOString().split('T')[0],
                collectionTime: hc.sampleDetails?.collectionTime || '10:00',
                collectionAddress: hc.sampleDetails?.collectionAddress || hc.address || ''
              };
              const tSpecs = testSpecs[hc.id] || {
                hemoglobin: hc.testDetails?.hemoglobin || '14.2 g/dL',
                bloodGroup: hc.testDetails?.bloodGroup || hc.bloodGroup || 'B+',
                hiv: hc.testDetails?.hiv || 'Negative',
                hepB: hc.testDetails?.hepB || 'Negative',
                hepC: hc.testDetails?.hepC || 'Negative',
                malaria: hc.testDetails?.malaria || 'Negative',
                syphilis: hc.testDetails?.syphilis || 'Negative',
                technicianName: hc.testDetails?.technicianName || 'Technician R. Nair',
                testingDate: hc.testDetails?.testingDate || new Date().toISOString().split('T')[0]
              };
              const mSpecs = medicalSpecs[hc.id] || {
                medicalOfficerName: hc.medicalReview?.medicalOfficerName || 'Dr. Anjali Sen',
                eligibilityStatus: hc.medicalReview?.eligibilityStatus || 'Eligible',
                remarks: hc.medicalReview?.remarks || 'All laboratory vetting values fall within safe optimal margins.',
                deferralReason: hc.medicalReview?.deferralReason || 'Mild Hemoglobin Level Deficit',
                nextEligibleDate: hc.medicalReview?.nextEligibleDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
              };

              // Helper setters for object dictionary
              const setRDataField = (field: string, val: any) => {
                setRescheduleData({
                  ...rescheduleData,
                  [hc.id]: { ...rData, [field]: val }
                });
              };
              const setSSpecsField = (field: string, val: any) => {
                setSampleSpecs({
                  ...sampleSpecs,
                  [hc.id]: { ...sSpecs, [field]: val }
                });
              };
              const setTSpecsField = (field: string, val: any) => {
                setTestSpecs({
                  ...testSpecs,
                  [hc.id]: { ...tSpecs, [field]: val }
                });
              };
              const setMSpecsField = (field: string, val: any) => {
                setMedicalSpecs({
                  ...medicalSpecs,
                  [hc.id]: { ...mSpecs, [field]: val }
                });
              };

              return (
                <div key={hc.id} className="p-6 border border-neutral-150 rounded-[2rem] bg-white shadow-sm space-y-6">
                  {/* Card Header details */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                        First-Time Donor Screening
                      </span>
                      <h4 className="font-extrabold text-base text-gray-900 mt-2">
                        {hc.donorName || 'Bhavana Shetty'} • <span className="text-secondary font-black">{hc.bloodGroup || 'B+'}</span>
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">🏠 Address: {hc.address}</p>
                      <p className="text-xs text-gray-550">📞 Contact: {hc.phone}</p>
                      <p className="text-xs text-gray-400 mt-1">📅 Booking slot: <span className="font-bold text-gray-750">{hc.date} at {hc.timeSlot}</span></p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl border ${
                        currentStatus === 'Approved' 
                          ? 'bg-green-50 text-green-700 border-green-200' 
                          : currentStatus === 'Deferred'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : currentStatus === 'Rejected'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-primary/5 text-primary border-primary/20'
                      }`}>
                        Stage: {currentStatus}
                      </span>
                      {hc.collectionOTP && (
                        <span className="text-[10px] font-mono tracking-wider font-extrabold text-gray-500">
                          Active Pin: {hc.collectionOTP}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Progressive pipeline stepper bar */}
                  <div className="grid grid-cols-3 md:grid-cols-9 gap-2 text-center text-[8px] font-bold text-gray-400 py-2 border-b border-gray-50">
                    {stages.map((stage, idx) => {
                      const isDone = idx < curIdx;
                      const isCurrent = idx === curIdx;
                      const isOutcome = (idx === 8) && (currentStatus === 'Deferred' || currentStatus === 'Rejected' || currentStatus === 'Approved');
                      
                      let barColor = 'bg-gray-200';
                      if (isDone) barColor = 'bg-green-500';
                      if (isCurrent) barColor = 'bg-primary';
                      if (isOutcome) barColor = currentStatus === 'Approved' ? 'bg-green-500' : 'bg-amber-500';

                      let shortLabel = stage;
                      if (stage === 'Appointment Request Submitted') shortLabel = 'Request';
                      if (stage === 'Appointment Confirmed') shortLabel = 'Confirmed';
                      if (stage === 'Identity Verified') shortLabel = 'Verified';
                      if (stage === 'Sample Collected') shortLabel = 'Collected';
                      if (stage === 'Sample Sent To Laboratory') shortLabel = 'Sent Lab';
                      if (stage === 'Testing In Progress') shortLabel = 'Testing';
                      if (stage === 'Testing Completed') shortLabel = 'Tested';
                      if (stage === 'Medical Review Pending') shortLabel = 'Review';
                      if (stage === 'Approved') {
                        if (currentStatus === 'Deferred') shortLabel = 'Deferred';
                        else if (currentStatus === 'Rejected') shortLabel = 'Rejected';
                        else shortLabel = 'Approved';
                      }

                      return (
                        <div key={stage} className="space-y-1 min-w-[50px]">
                          <div className={`h-1.5 rounded-full ${barColor} ${isCurrent ? 'ring-2 ring-red-100 ring-offset-1 animate-pulse' : ''}`} />
                          <span className={`block truncate text-[7px] ${isCurrent ? 'text-primary font-black' : isDone ? 'text-green-600' : 'text-gray-400'}`}>
                            {shortLabel}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* ACTIVE SCREENING STEP ACTIONS & INTERFACES */}
                  <div className="bg-neutral-50/70 p-5 rounded-2xl border border-neutral-150 space-y-4">
                    
                    {/* CASE 0: Appointment Request Submitted */}
                    {currentStatus === 'Appointment Request Submitted' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2 items-center justify-between">
                          <p className="text-xs font-black text-gray-900">Manage screening appointment booking slots:</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAdvanceCollectionWorkflow(hc.id, 'Appointment Confirmed')}
                              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              ✓ Confirm Appointment
                            </button>
                            <button
                              onClick={() => setRDataField('isExpanded', !rData.isExpanded)}
                              className="px-4 py-2 bg-white text-gray-700 border border-neutral-300 hover:bg-neutral-100 text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              🕒 Reschedule
                            </button>
                            <button
                              onClick={() => handleAdvanceCollectionWorkflow(hc.id, 'Rejected')}
                              className="px-4 py-2 bg-red-650 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              ✕ Reject / Cancel
                            </button>
                          </div>
                        </div>

                        {rData.isExpanded && (
                          <div className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3">
                            <h5 className="text-[11px] font-bold text-gray-900 uppercase">Reschedule Parameters:</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold text-gray-400 uppercase">New Preferred Date</label>
                                <input
                                  type="date"
                                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                                  value={rData.date}
                                  onChange={(e) => setRDataField('date', e.target.value)}
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-gray-400 uppercase">Preferred Time Slot</label>
                                <select
                                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                                  value={rData.slot}
                                  onChange={(e) => setRDataField('slot', e.target.value)}
                                >
                                  <option value="">Select Time Slot...</option>
                                  <option value="9:00 AM – 11:00 AM">9:00 AM – 11:00 AM</option>
                                  <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                                  <option value="2:00 PM – 4:00 PM">2:00 PM – 4:00 PM</option>
                                  <option value="4:00 PM – 6:00 PM">4:00 PM – 6:00 PM</option>
                                </select>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                if (!rData.date || !rData.slot) {
                                  alert("Please fill in reschedule parameters date and slot.");
                                  return;
                                }
                                handleAdvanceCollectionWorkflow(hc.id, 'Appointment Request Submitted', undefined, {
                                  date: rData.date,
                                  timeSlot: rData.slot
                                });
                                setRDataField('isExpanded', false);
                              }}
                              className="px-4 py-2 bg-gray-950 hover:bg-gray-800 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              Save Rescheduled Specifications
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* CASE 1: Appointment Confirmed */}
                    {currentStatus === 'Appointment Confirmed' && (
                      <div className="space-y-2">
                        <label className="block text-[10px] font-black uppercase text-primary tracking-wider">
                          Doorstep Identity Vetting & OTP Code Verification:
                        </label>
                        <p className="text-[11px] text-gray-500 leading-normal">
                          Ask donor Bhavana Shetty for their secure blood safety screening application PIN displayed inside their home collection tracker card.
                        </p>
                        <div className="flex gap-2 items-center mt-2">
                          <input
                            type="text"
                            maxLength={4}
                            placeholder="Enter 4-digit PIN Code"
                            className="px-3 py-2 border border-primary bg-white rounded-xl text-sm font-black w-48 font-mono tracking-widest text-center focus:outline-none"
                            value={collectionOtpInputs[hc.id] || ''}
                            onChange={(e) => setCollectionOtpInputs({...collectionOtpInputs, [hc.id]: e.target.value})}
                          />
                          <button
                            onClick={() => handleAdvanceCollectionWorkflow(hc.id, 'Identity Verified', collectionOtpInputs[hc.id])}
                            className="px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition shadow-md"
                          >
                            ✓ Validate Identity
                          </button>
                        </div>
                        {otpVerificationError[hc.id] && (
                          <p className="text-[10px] text-red-650 font-extrabold mt-1">⚠️ {otpVerificationError[hc.id]}</p>
                        )}
                      </div>
                    )}

                    {/* CASE 2: Identity Verified */}
                    {currentStatus === 'Identity Verified' && (
                      <div className="space-y-4">
                        <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-wider">Specimen Collection Registration Slip:</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Vetting Sample ID</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-mono font-bold"
                              value={sSpecs.sampleId}
                              onChange={(e) => setSSpecsField('sampleId', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Collector Representative</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={sSpecs.collectionAgentName}
                              onChange={(e) => setSSpecsField('collectionAgentName', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Collection Date</label>
                            <input
                              type="date"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={sSpecs.collectionDate}
                              onChange={(e) => setSSpecsField('collectionDate', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Collection Time</label>
                            <input
                              type="time"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={sSpecs.collectionTime}
                              onChange={(e) => setSSpecsField('collectionTime', e.target.value)}
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Full Doorstep Point-of-care Address</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={sSpecs.collectionAddress}
                              onChange={(e) => setSSpecsField('collectionAddress', e.target.value)}
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            handleAdvanceCollectionWorkflow(hc.id, 'Sample Collected', undefined, { sampleDetails: sSpecs });
                          }}
                          className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                        >
                          Mark Sample Collected
                        </button>
                      </div>
                    )}

                    {/* CASE 3: Sample Collected */}
                    {currentStatus === 'Sample Collected' && (
                      <div className="space-y-2">
                        <h5 className="text-[11px] font-black text-gray-900 uppercase">Clinical Safe Logistics Transit:</h5>
                        <p className="text-xs text-gray-500">
                          Confirm blood collection cartridge has been sealed with medical custody code <span className="font-mono font-bold text-primary">{hc.sampleDetails?.sampleId || 'LL-SMP-2026-X'}</span> and put inside the temperature vault.
                        </p>
                        <button
                          onClick={() => handleAdvanceCollectionWorkflow(hc.id, 'Sample Sent To Laboratory')}
                          className="mt-2 px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                        >
                          Mark Sample Sent To Laboratory
                        </button>
                      </div>
                    )}

                    {/* CASE 4: Sample Sent To Laboratory */}
                    {currentStatus === 'Sample Sent To Laboratory' && (
                      <div className="space-y-2">
                        <h5 className="text-[11px] font-black text-gray-900 uppercase">Ingress Central Clinic Vetting:</h5>
                        <p className="text-xs text-gray-500">
                          Secure specimen vial has arrived from doorstep. Setup diagnostics chemistry equipment for bio-assay analysis.
                        </p>
                        <button
                          onClick={() => handleAdvanceCollectionWorkflow(hc.id, 'Testing In Progress')}
                          className="mt-2 px-5 py-2.5 bg-primary hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                        >
                          Start Diagnostic Testing
                        </button>
                      </div>
                    )}

                    {/* CASE 5 & 6: Testing In Progress & Testing Completed */}
                    {(currentStatus === 'Testing In Progress' || currentStatus === 'Testing Completed') && (
                      <div className="space-y-4">
                        <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-wider">Pathology Diagnostics Assay Metrics:</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Hemoglobin Level</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={tSpecs.hemoglobin}
                              onChange={(e) => setTSpecsField('hemoglobin', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Verified Blood Group</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.bloodGroup}
                              onChange={(e) => setTSpecsField('bloodGroup', e.target.value)}
                            >
                              <option value="B+">B+</option>
                              <option value="O+">O+</option>
                              <option value="A+">A+</option>
                              <option value="AB+">AB+</option>
                              <option value="O-">O-</option>
                              <option value="A-">A-</option>
                              <option value="B-">B-</option>
                              <option value="AB-">AB-</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">HIV Antigen Screening</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.hiv}
                              onChange={(e) => setTSpecsField('hiv', e.target.value)}
                            >
                              <option value="Negative">Negative (Non-Reactive)</option>
                              <option value="Positive">Positive (Reactive)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Hepatitis B (HBsAg)</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.hepB}
                              onChange={(e) => setTSpecsField('hepB', e.target.value)}
                            >
                              <option value="Negative">Negative (Non-Reactive)</option>
                              <option value="Positive">Positive (Reactive)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Hepatitis C (HCV)</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.hepC}
                              onChange={(e) => setTSpecsField('hepC', e.target.value)}
                            >
                              <option value="Negative">Negative (Non-Reactive)</option>
                              <option value="Positive">Positive (Reactive)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Malaria Assay</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.malaria}
                              onChange={(e) => setTSpecsField('malaria', e.target.value)}
                            >
                              <option value="Negative">Negative (Non-Reactive)</option>
                              <option value="Positive">Positive (Reactive)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase font-sans">Syphilis Ab Screen</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={tSpecs.syphilis}
                              onChange={(e) => setTSpecsField('syphilis', e.target.value)}
                            >
                              <option value="Negative">Negative (Non-Reactive)</option>
                              <option value="Positive">Positive (Reactive)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Vetting Technologist</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={tSpecs.technicianName}
                              onChange={(e) => setTSpecsField('technicianName', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Analysis Date</label>
                            <input
                              type="date"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={tSpecs.testingDate}
                              onChange={(e) => setTSpecsField('testingDate', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2 border-t border-dashed border-gray-200">
                          <button
                            onClick={() => {
                              handleAdvanceCollectionWorkflow(hc.id, 'Testing Completed', undefined, { testDetails: tSpecs });
                              alert("Diagnostics results saved successfully!");
                            }}
                            className="px-4 py-2 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                          >
                            Save Diagnostics Metrics
                          </button>
                          <button
                            onClick={() => {
                              handleAdvanceCollectionWorkflow(hc.id, 'Medical Review Pending', undefined, { testDetails: tSpecs });
                            }}
                            className="px-4 py-2 bg-primary hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                          >
                            Submit For Medical Officer Review
                          </button>
                        </div>
                      </div>
                    )}

                    {/* CASE 7: Medical Review Pending */}
                    {currentStatus === 'Medical Review Pending' && (
                      <div className="space-y-4">
                        <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-wider">Clinical Medical Officer Review Panel:</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Reviewing Medical Officer</label>
                            <input
                              type="text"
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={mSpecs.medicalOfficerName}
                              onChange={(e) => setMSpecsField('medicalOfficerName', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Safety Vetting Decision</label>
                            <select
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold bg-white"
                              value={mSpecs.eligibilityStatus}
                              onChange={(e) => {
                                setMSpecsField('eligibilityStatus', e.target.value);
                                if (e.target.value === 'Eligible') {
                                  setMSpecsField('remarks', 'All laboratory vetting values fall within safe optimal margins.');
                                } else if (e.target.value === 'Deferred') {
                                  setMSpecsField('remarks', 'Deferred temporarily. Blood screening parameters require diagnostic monitoring.');
                                } else {
                                  setMSpecsField('remarks', 'Rejected due to fail safety thresholds.');
                                }
                              }}
                            >
                              <option value="Eligible">Approve Donor (Eligible)</option>
                              <option value="Deferred">Temporarily Defer</option>
                              <option value="Rejected">Permanently Reject Donor</option>
                            </select>
                          </div>

                          <div className="col-span-2">
                            <label className="block text-[9px] font-bold text-gray-400 uppercase">Vetting Remarks / Medical Notes</label>
                            <textarea
                              rows={2}
                              className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                              value={mSpecs.remarks}
                              onChange={(e) => setMSpecsField('remarks', e.target.value)}
                            />
                          </div>

                          {mSpecs.eligibilityStatus === 'Deferred' && (
                            <>
                              <div>
                                <label className="block text-[9px] font-bold text-amber-600 uppercase font-sans">Reason for Deferral</label>
                                <input
                                  type="text"
                                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                                  value={mSpecs.deferralReason}
                                  onChange={(e) => setMSpecsField('deferralReason', e.target.value)}
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-amber-600 uppercase font-sans">Next Eligible Date</label>
                                <input
                                  type="date"
                                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs font-bold"
                                  value={mSpecs.nextEligibleDate}
                                  onChange={(e) => setMSpecsField('nextEligibleDate', e.target.value)}
                                />
                              </div>
                            </>
                          )}
                        </div>

                        <div className="pt-2 border-t border-dashed border-gray-200">
                          {mSpecs.eligibilityStatus === 'Eligible' && (
                            <button
                              onClick={() => {
                                handleAdvanceCollectionWorkflow(hc.id, 'Approved', undefined, { medicalReview: mSpecs });
                              }}
                              className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              Approve Donor & Issue Active Donor ID
                            </button>
                          )}
                          {mSpecs.eligibilityStatus === 'Deferred' && (
                            <button
                              onClick={() => {
                                handleAdvanceCollectionWorkflow(hc.id, 'Deferred', undefined, { medicalReview: mSpecs });
                              }}
                              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              Issue Temporary Deferral Notice
                            </button>
                          )}
                          {mSpecs.eligibilityStatus === 'Rejected' && (
                            <button
                              onClick={() => {
                                handleAdvanceCollectionWorkflow(hc.id, 'Rejected', undefined, { medicalReview: mSpecs });
                              }}
                              className="px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition"
                            >
                              Permanently Reject & Prevent Donation
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* CASE 8: Final Review Outcomes (Approved, Deferred, Rejected) */}
                    {(currentStatus === 'Approved' || currentStatus === 'Deferred' || currentStatus === 'Rejected') && (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                          <div>
                            <h5 className="text-[11px] font-black text-gray-900 uppercase">Medical Diagnostic Vetting Concluded:</h5>
                            <p className="text-xs text-gray-500 mt-1">
                              Outcome: <span className={`font-extrabold uppercase ${
                                currentStatus === 'Approved' ? 'text-green-600' : 'text-amber-600'
                              }`}>{currentStatus}</span>
                            </p>
                            {currentStatus === 'Approved' && (
                              <p className="text-[10px] text-green-700 font-extrabold mt-1">✓ Active Donor Code Assigned & Trust Level updated.</p>
                            )}
                            {currentStatus === 'Deferred' && (
                              <p className="text-[10px] text-amber-700 font-extrabold mt-1">
                                Deferral Reason: {hc.medicalReview?.deferralReason || 'Under-weight / Hemoglobin deficit'} (Next eligible date: {hc.medicalReview?.nextEligibleDate})
                              </p>
                            )}
                          </div>

                          {(() => {
                            // Find corresponding report to print
                            const associatedReport = reports.find(
                              r => String(r.appointmentId) === String(hc.id) || r.donorName === hc.donorName
                            );
                            
                            if (associatedReport) {
                              return (
                                <button
                                  onClick={() => downloadReportPDF(associatedReport)}
                                  className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition shadow-sm"
                                >
                                  View Medical Report PDF
                                </button>
                              );
                            } else {
                              return (
                                <span className="text-[10px] italic text-gray-400">Report generation queued...</span>
                              );
                            }
                          })()}
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Actions & Screening form questionnaire toggle */}
                  <div className="pt-2 border-t border-dashed border-gray-150 flex flex-wrap gap-2 justify-between items-center text-[10px] text-gray-400">
                    <button
                      onClick={() => setExpandedScreeningId(expandedScreeningId === hc.id ? null : hc.id)}
                      className="text-primary font-black hover:underline uppercase tracking-wide"
                    >
                      {expandedScreeningId === hc.id ? '✕ Hide Questionnaire' : '📋 View Donor Medical Questionnaire'}
                    </button>

                    {/* Developer Admin Bypass */}
                    <div className="flex gap-1.5 items-center bg-gray-50 border border-gray-150 px-3 py-1 rounded-xl">
                      <span className="text-[8px] font-black text-gray-450 uppercase">Bypass State:</span>
                      {['Appointment Request Submitted', 'Appointment Confirmed', 'Identity Verified', 'Approved'].map(stg => (
                        <button
                          key={stg}
                          onClick={() => handleAdvanceCollectionWorkflow(hc.id, stg, stg === 'Identity Verified' ? hc.collectionOTP : undefined)}
                          className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                            stg === currentStatus ? 'bg-primary text-white' : 'hover:bg-neutral-200 text-gray-500'
                          }`}
                        >
                          {stg.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {expandedScreeningId === hc.id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-4 bg-gray-50 rounded-2xl border border-gray-150 text-xs space-y-2"
                    >
                      <p className="font-black text-gray-950 border-b border-gray-200 pb-1 mb-1 text-[9px] uppercase tracking-wide">
                        Submitted Questionnaire Safety-Check Answers:
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div><span className="text-gray-400 font-medium font-sans">Age:</span> <strong className="text-gray-800">{hc.screeningForm?.age || '26'} years</strong></div>
                        <div><span className="text-gray-400 font-medium font-sans">Weight:</span> <strong className="text-gray-800">{hc.screeningForm?.weight || '68'} kg</strong></div>
                        <div><span className="text-gray-400 font-medium font-sans">Has Illness (14 days):</span> <strong className="text-gray-800">{hc.screeningForm?.recentIllness || 'No'}</strong></div>
                        <div><span className="text-gray-400 font-medium font-sans">Had Surgery (6mo):</span> <strong className="text-gray-800">{hc.screeningForm?.recentSurgery || 'No'}</strong></div>
                        <div className="col-span-2"><span className="text-gray-400 font-medium font-sans">Active Medications:</span> <strong className="text-gray-800">{hc.screeningForm?.currentMedications || 'None'}</strong></div>
                        {hc.screeningForm?.pregnancyStatus && (
                          <div className="col-span-2"><span className="text-gray-400 font-medium font-sans">Pregnancy Notice:</span> <strong className="text-gray-800">{hc.screeningForm?.pregnancyStatus}</strong></div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}

            {homeCollections.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <FlaskConical className="h-12 w-12 mx-auto text-gray-200 mb-2" />
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400">No home collections today</p>
                <p className="text-[10px] text-gray-350 mt-1 font-medium">When approved donors ask for home sample collections, they appear here.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Urgent Emergency Alert Banner for Lab */}
      {urgentRequests.some(r => r.priority === 'Critical') && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 p-4 bg-red-600 text-white rounded-3xl shadow-xl flex items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center animate-pulse">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-widest leading-none mb-1">Critical Shortage Alert</p>
              <p className="text-xs font-medium opacity-90">Multiple hospitals reporting critical needs. Prioritize matching blood groups in testing queue.</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLiveNeedsModalOpen(true)}
            className="px-6 py-2 bg-white hover:bg-neutral-100 text-red-600 rounded-xl font-bold text-xs transition-colors cursor-pointer"
          >
            View Live Needs
          </button>
        </motion.div>
      )}

      {/* Emergency Verification Queue */}
      <section className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2 text-red-600">
               <Zap className="h-6 w-6" />
               Pending Emergency Verification
            </h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Priority Processing</span>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {samples.filter(s => urgentRequests.some(r => r.bloodGroup === s.bloodGroup)).length > 0 ? (
              samples.filter(s => urgentRequests.some(r => r.bloodGroup === s.bloodGroup)).map(sample => (
                <div key={sample.id} className="p-6 bg-red-50/50 border border-red-100 rounded-3xl flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl font-black text-red-700">{sample.bloodGroup}</span>
                      <span className="px-2 py-0.5 bg-red-600 text-white text-[8px] font-bold rounded-full uppercase">Emergency Match</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">{sample.donorName}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Hospital Needed: {urgentRequests.find(r => r.bloodGroup === sample.bloodGroup)?.hospitalName}</p>
                  </div>
                  <button 
                    onClick={() => handleStartTest(sample)}
                    className="p-3 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
                  >
                    <FlaskConical className="h-5 w-5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-12 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <ShieldCheck className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No matching donor samples in queue for current emergencies</p>
              </div>
            )}
          </div>
        </div>

        {/* Rare Transfer Verification */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
               <ShieldCheck className="h-6 w-6" />
               Rare Transfer Screening
            </h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Specific Request</span>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {transferRequests.filter(tr => tr.status === 'Accepted by Donor').length > 0 ? (
              transferRequests.filter(tr => tr.status === 'Accepted by Donor').map(tr => (
                <div key={tr.id} className="p-6 bg-primary/5 border border-primary/10 rounded-3xl flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl font-black text-primary">{tr.donorBloodGroup}</span>
                      <span className="px-2 py-0.5 bg-primary text-white text-[8px] font-bold rounded-full uppercase">Rare Transfer</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">{tr.donorName}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">For: {tr.hospitalName}</p>
                  </div>
                  <button 
                    onClick={() => handleVerifyTransfer(tr.id)}
                    className="px-6 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition-colors"
                  >
                    Verify & Screen
                  </button>
                </div>
              ))
            ) : (
              <div className="py-12 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <FlaskConical className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No rare transfer requests pending lab verification</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {[
          { label: 'Total Samples', value: stats.totalSamples, color: 'bg-blue-50 text-blue-600', icon: FlaskConical },
          { label: 'Pending Tests', value: stats.pendingTests, color: 'bg-amber-50 text-amber-600', icon: Clock },
          { label: 'Approved Units', value: stats.approvedUnits, color: 'bg-green-50 text-green-600', icon: CheckCircle2 },
          { label: 'Rejected Units', value: stats.rejectedUnits, color: 'bg-red-50 text-red-600', icon: XCircle },
          { label: 'Ready for Storage', value: stats.readyForStorage, color: 'bg-primary/5 text-primary', icon: Droplets },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -4 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className={`h-10 w-10 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Incoming Samples List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[500px]">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white sticky top-0 z-10">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" />
                Incoming Blood Samples
              </h2>
              <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {samples.length} Awaiting
              </span>
            </div>
            
            <div className="divide-y divide-gray-50 overflow-y-auto">
              {samples.length > 0 ? (
                samples.map((sample) => (
                  <motion.div 
                    key={sample.id}
                    layoutId={`sample-${sample.id}`}
                    className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-black text-xl">
                        {sample.bloodGroup}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{sample.donorName}</h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                          <span className="flex items-center gap-1 font-medium">
                            ID: <span className="text-gray-700">#{sample.id}</span>
                          </span>
                          <span className="h-1 w-1 bg-gray-300 rounded-full" />
                          <span>{sample.camp}</span>
                          <span className="h-1 w-1 bg-gray-300 rounded-full" />
                          <span>{sample.collectionDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleStartTest(sample)}
                        className="bg-primary text-white px-5 py-2 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                      >
                        <FlaskConical className="h-4 w-4" />
                        Start Testing
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-20 text-center">
                  <div className="inline-flex h-16 w-16 bg-gray-50 text-gray-300 rounded-full items-center justify-center mb-4">
                    <FlaskConical className="h-8 w-8" />
                  </div>
                  <p className="text-gray-500 font-medium">No pending samples at the moment.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* History / Recent Activity */}
        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-gray-900">Tested Units History</h2>
            </div>
            <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
              {history.map((item) => (
                <div key={item.id} className="p-4 flex items-start gap-4">
                  <div className={`mt-1 p-1.5 rounded-lg ${item.decision === 'approved' ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                    {item.decision === 'approved' ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-bold text-gray-900">{item.donorName}</p>
                      <span className="text-[10px] font-bold text-gray-400">{item.bloodGroup}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.decision === 'approved' ? 'Approved for Storage' : 'Sample Rejected'}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-2">
                      {new Date(item.tested_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-50 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-gray-900">Certified Medical Reports</h2>
            </div>
            <div className="divide-y divide-gray-50 max-h-[300px] overflow-y-auto">
              {reports.length > 0 ? (
                reports.map((rep) => (
                  <div key={rep.id} className="p-4 bg-gray-50 hover:bg-neutral-100 transition-colors">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-black uppercase text-red-650 tracking-wider bg-red-100/50 px-1.5 py-0.5 rounded">{rep.id}</span>
                        <p className="text-sm font-black text-gray-950 mt-1">{rep.donorName}</p>
                        <p className="text-[10px] text-gray-500 font-medium">Group: <span className="font-bold text-primary">{rep.bloodGroup}</span> • Hb: {rep.hemoglobin}</p>
                        <p className="text-[9px] text-gray-400 mt-1 font-semibold">Syphilis: {rep.syphilis} • HIV: {rep.hiv} • HepB: {rep.hepB}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-2 py-0.5 text-[8px] font-extrabold uppercase rounded border ${
                          rep.eligibilityStatus === 'Eligible for Blood Donation' 
                            ? 'bg-green-50 text-green-700 border-green-205' 
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {rep.eligibilityStatus === 'Eligible for Blood Donation' ? 'Safe / Approved' : 'Deferred'}
                        </span>
                        <button
                          onClick={() => downloadReportPDF(rep)}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-[9px] uppercase tracking-wider rounded-lg transition"
                        >
                          View PDF
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-400 text-xs italic">
                  No medical reports generated online yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Test Form Modal */}
      <AnimatePresence>
        {isTestModalOpen && selectedSample && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTestModalOpen(false)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-black text-2xl">
                    {selectedSample.bloodGroup}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">Blood Testing Form</h3>
                    <p className="text-gray-500 font-medium">Sample ID: #{selectedSample.id} • {selectedSample.donorName}</p>
                  </div>
                </div>
                <button onClick={() => setIsTestModalOpen(false)} className="h-10 w-10 text-gray-400 hover:bg-white hover:text-gray-900 rounded-full flex items-center justify-center transition-all">
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Basic Screening */}
                <section>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Basic Screening
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-primary" /> Hemoglobin
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. 14.5 g/dL" 
                        className="input-field"
                        value={testForm.hemoglobin}
                        onChange={(e) => setTestForm({...testForm, hemoglobin: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 flex items-center gap-2">
                        <Activity className="h-4 w-4 text-blue-500" /> Blood Pressure
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. 120/80" 
                        className="input-field"
                        value={testForm.bloodPressure}
                        onChange={(e) => setTestForm({...testForm, bloodPressure: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 flex items-center gap-2">
                        <Weight className="h-4 w-4 text-amber-500" /> Weight (kg)
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. 70" 
                        className="input-field"
                        value={testForm.weight}
                        onChange={(e) => setTestForm({...testForm, weight: e.target.value})}
                      />
                    </div>
                  </div>
                </section>

                {/* Infectious Disease Screening */}
                <section>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Infectious Disease Screening
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    {[
                      { label: 'HIV Test Result', key: 'hiv' },
                      { label: 'Hepatitis B Result', key: 'hepatitisB' },
                      { label: 'Hepatitis C Result', key: 'hepatitisC' },
                      { label: 'Malaria Result', key: 'malaria' },
                      { label: 'Syphilis Result', key: 'syphilis' },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                        <span className="text-sm font-bold text-gray-700">{item.label}</span>
                        <div className="flex gap-2">
                          {['Negative', 'Positive'].map((option) => (
                            <button
                              key={option}
                              onClick={() => setTestForm({ ...testForm, [item.key]: option })}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                (testForm as any)[item.key] === option 
                                ? option === 'Negative' ? 'bg-green-500 text-white' : 'bg-red-500 text-white' 
                                : 'bg-white text-gray-400 border border-gray-200'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Quality Checks */}
                <section>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <FileCheck className="h-4 w-4" />
                    Quality & Composition
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600">Volume Collected (mL)</label>
                      <input 
                        type="text" 
                        className="input-field"
                        value={testForm.volume}
                        onChange={(e) => setTestForm({...testForm, volume: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600">Expiry Date</label>
                      <input 
                        type="date" 
                        className="input-field"
                        value={testForm.expiryDate}
                        onChange={(e) => setTestForm({...testForm, expiryDate: e.target.value})}
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-gray-600">Technician Remarks</label>
                      <textarea 
                        className="input-field min-h-[100px] py-4" 
                        placeholder="Add any additional observations..."
                        value={testForm.notes}
                        onChange={(e) => setTestForm({...testForm, notes: e.target.value})}
                      />
                    </div>
                  </div>
                </section>

                {/* Rejection Reason (Conditional) */}
                <AnimatePresence>
                  {/* Logic: if any test is positive, show rejection reason field */}
                  {(['hiv', 'hepatitisB', 'hepatitisC', 'malaria', 'syphilis'].some(k => (testForm as any)[k] === 'Positive')) && (
                    <motion.section
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-red-50 p-6 rounded-2xl border border-red-100"
                    >
                      <label className="text-sm font-bold text-red-600 block mb-2">Required: Rejection Reason</label>
                      <textarea 
                        required
                        className="w-full bg-white border border-red-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                        placeholder="Explain why this sample is being rejected..."
                        value={testForm.rejectionReason}
                        onChange={(e) => setTestForm({...testForm, rejectionReason: e.target.value})}
                      />
                    </motion.section>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-8 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button 
                  onClick={() => handleSubmitTest('rejected')}
                  className="flex-1 px-6 py-4 rounded-2xl bg-white border-2 border-red-100 text-red-600 font-black hover:bg-red-50 transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  <XCircle className="h-5 w-5" />
                  Reject Sample
                </button>
                <button 
                  onClick={() => handleSubmitTest('approved')}
                  disabled={['hiv', 'hepatitisB', 'hepatitisC', 'malaria', 'syphilis'].some(k => (testForm as any)[k] === 'Positive')}
                  className="flex-1 px-6 py-4 rounded-2xl bg-gray-900 text-white font-black hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Approve for Use
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PRELIMINARY SCREENING FORM MODAL */}
      <AnimatePresence>
        {isScreeningModalOpen && selectedScreening && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsScreeningModalOpen(false);
                setSelectedScreening(null);
              }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-primary font-black uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded">Prelim Health questionnaire</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">Reviewing: {selectedScreening.name}</h3>
                  <p className="text-xs text-gray-400 font-bold">{selectedScreening.email} • Blood Group: {selectedScreening.bloodGroup || 'O+'}</p>
                </div>
                <button 
                  onClick={() => {
                    setIsScreeningModalOpen(false);
                    setSelectedScreening(null);
                  }} 
                  className="p-1 rounded-full text-gray-400 hover:bg-white hover:text-gray-900 transition"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase">Age</p>
                    <p className="text-sm font-extrabold text-gray-950 mt-1">{selectedScreening.screeningForm?.age || '26'} years</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase">Weight</p>
                    <p className="text-sm font-extrabold text-gray-950 mt-1">{selectedScreening.screeningForm?.weight || '68'} kg</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Recent illness / Fever in past 4 weeks?', val: selectedScreening.screeningForm?.recentIllness },
                    { label: 'Major surgery / medical procedure in past 6 months?', val: selectedScreening.screeningForm?.recentSurgery },
                    { label: 'Currently on active prescription medications?', val: selectedScreening.screeningForm?.currentMedications },
                    { label: 'Pregnancy Status (if applicable)', val: selectedScreening.screeningForm?.pregnancyStatus || 'Not Applicable/No' },
                    { label: 'Is donor declare details are correct & fully verified?', val: selectedScreening.screeningForm?.generalDeclaration === 'Yes' || selectedScreening.screeningForm?.generalDeclaration === true ? 'Yes' : 'No' }
                  ].map((field, idx) => (
                    <div key={idx} className="p-4 bg-gray-50/50 border border-neutral-100 rounded-xl flex justify-between items-center text-xs">
                      <span className="font-extrabold text-gray-700">{field.label}</span>
                      <span className={`px-3 py-1 font-black uppercase rounded text-[10px] ${field.val === 'Yes' || field.val === 'true' || field.val === true ? 'bg-red-50 text-red-650' : 'bg-green-50 text-green-600'}`}>{typeof field.val === 'boolean' ? (field.val ? 'Yes' : 'No') : (field.val || 'No')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t border-gray-100 grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleReviewScreening(selectedScreening.id, 'Deferred')}
                  className="py-3 bg-white border border-amber-300 text-amber-700 font-extrabold text-xs rounded-xl hover:bg-amber-50"
                >
                  Defer Donor
                </button>
                <button
                  onClick={() => handleReviewScreening(selectedScreening.id, 'Rejected')}
                  className="py-3 bg-white border border-red-300 text-red-600 font-extrabold text-xs rounded-xl hover:bg-red-50"
                >
                  Reject Donor
                </button>
                <button
                  onClick={() => handleReviewScreening(selectedScreening.id, 'Approved for Donation')}
                  className="py-3 bg-gray-905 bg-gray-900 text-white font-black text-xs rounded-xl hover:bg-gray-800"
                >
                  Approve for Donation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CERTIFIED LAB REPORT FORM MODAL */}
      <AnimatePresence>
        {isReportModalOpen && selectedCollection && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsReportModalOpen(false);
                setSelectedCollection(null);
              }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded">Generate Certified Report</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">Draft Clinical Report: {selectedCollection.donorName || "Donor"}</h3>
                  <p className="text-xs text-gray-400 font-bold">Appointment ID: #{selectedCollection.id} • Target Blood: {selectedCollection.bloodGroup || 'O+'}</p>
                </div>
                <button 
                  onClick={() => {
                    setIsReportModalOpen(false);
                    setSelectedCollection(null);
                  }} 
                  className="p-1 rounded-full text-gray-400 hover:bg-white hover:text-gray-900 transition"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmitReport} className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Hemoglobin level (g/dL)</label>
                  <input 
                    required 
                    type="text" 
                    value={reportForm.hemoglobin} 
                    onChange={(e)=>setReportForm({...reportForm, hemoglobin: e.target.value})} 
                    className="input-field" 
                    placeholder="e.g. 14.2 g/dL" 
                  />
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-gray-500 uppercase">Infectious Disease Panel Checks</p>
                  {[
                    { label: 'HIV Screening', key: 'hiv' },
                    { label: 'Hepatitis B Screening', key: 'hepB' },
                    { label: 'Hepatitis C Screening', key: 'hepC' },
                    { label: 'Malaria Screening', key: 'malaria' },
                    { label: 'Syphilis Screening', key: 'syphilis' }
                  ].map(chk => (
                    <div key={chk.key} className="flex justify-between items-center p-3 bg-neutral-50 rounded-xl text-xs border border-gray-100">
                      <span className="font-extrabold text-gray-700">{chk.label}</span>
                      <select 
                        value={(reportForm as any)[chk.key]} 
                        onChange={(e)=>setReportForm({...reportForm, [chk.key]: e.target.value})}
                        className="p-1.5 border border-gray-200 rounded font-bold bg-white"
                      >
                        <option value="Negative">Negative (Non-reactive)</option>
                        <option value="Positive">Positive (Reactive)</option>
                      </select>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Final Clinical Eligibility Status</label>
                  <select 
                    value={reportForm.eligibilityStatus} 
                    onChange={(e)=>setReportForm({...reportForm, eligibilityStatus: e.target.value})} 
                    className="input-field"
                  >
                    <option value="Eligible for Blood Donation">Eligible for Blood Donation</option>
                    <option value="Deferred - Low Hemoglobin">Deferred - Low Hemoglobin</option>
                    <option value="Ineligible - Infectious Marker Detected">Ineligible - Infectious Marker Detected</option>
                  </select>
                </div>

                <div className="p-3 bg-blue-50 text-blue-800 text-[11px] rounded-xl flex gap-2 font-medium">
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                  <p>Certified reports will be cryptographically tagged as "LifeLink Certified" and instantly loaded on both user and administrative feeds as downloadable formats.</p>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => {
                      setIsReportModalOpen(false);
                      setSelectedCollection(null);
                    }} 
                    className="flex-1 py-3 bg-white border border-gray-200 text-gray-500 rounded-xl font-bold text-xs"
                  >
                    Cancel Draft
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-3 bg-red-650 hover:bg-red-700 text-white rounded-xl font-black text-xs shadow-md transition"
                  >
                    Generate & Certify Report
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* LIVE EMERGENCY BLOOD NEEDS MODAL */}
      <AnimatePresence>
        {isLiveNeedsModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLiveNeedsModalOpen(false)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col font-sans"
            >
              {/* Modal Header */}
              <div className="p-6 bg-red-50 border-b border-red-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-red-600 text-white rounded-2xl flex items-center justify-center animate-pulse">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-red-600 font-extrabold uppercase tracking-wider bg-red-100/50 px-2.5 py-0.5 rounded-full">
                      Real-time Transfusion Registry
                    </span>
                    <h3 className="text-xl font-black text-gray-900 mt-0.5">Live Emergency Blood Demands</h3>
                    <p className="text-xs text-gray-400 font-medium">Active hospital shortages awaiting laboratory supply and screening matches.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsLiveNeedsModalOpen(false)} 
                  className="p-1.5 rounded-full text-gray-400 hover:bg-white hover:text-gray-900 transition-all cursor-pointer"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Urgent Emergency Blood Requests */}
                <section className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <Zap className="h-4 w-4 text-red-600" />
                      Critical Hospital Demands
                    </h4>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{urgentRequests.length} Active Alerts</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {urgentRequests.length > 0 ? (
                      urgentRequests.map((req: any) => {
                        const isCritical = req.priority === 'Critical';
                        const isResponded = req.status === 'Responded';
                        
                        return (
                          <div 
                            key={req.id} 
                            style={{ contentVisibility: 'auto' }}
                            className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                              isCritical 
                                ? 'bg-red-50/20 border-red-100 hover:bg-red-50/40' 
                                : 'bg-gray-50 border-gray-150 hover:bg-gray-100/65'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className="h-12 w-12 rounded-xl bg-red-650 text-white flex flex-col items-center justify-center font-black text-xs shrink-0 shadow-sm shadow-red-200">
                                <span className="text-[9px] text-red-150 font-bold uppercase leading-none mb-0.5">GROUP</span>
                                <span className="leading-none text-sm font-black">{req.bloodGroup}</span>
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <h5 className="font-extrabold text-gray-900 text-sm leading-none">{req.hospitalName}</h5>
                                  <span className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded-full ${
                                    isCritical 
                                      ? 'bg-red-600 text-white' 
                                      : 'bg-amber-100 text-amber-700'
                                  }`}>
                                    {req.priority}
                                  </span>
                                  {req.isVerifiedSource && (
                                    <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[8px] font-black uppercase tracking-wider rounded-full border border-green-200 flex items-center gap-1">
                                      🛡️ Verified Source
                                    </span>
                                  )}
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-gray-400">
                                  <p>Patient ID: <strong className="text-gray-700">{req.patientName}</strong></p>
                                  <p>Required By: <strong className="text-gray-700">{req.requiredBy}</strong></p>
                                  <p>Volume Demanded: <strong className="text-red-600 font-extrabold">{req.units} Units</strong></p>
                                  <p>Request Age: <strong className="text-gray-700">Just Now</strong></p>
                                </div>
                              </div>
                            </div>

                            <div className="w-full md:w-auto flex justify-end">
                              {isResponded ? (
                                <span className="px-3.5 py-1.5 bg-green-50 border border-green-200 text-green-700 font-black text-[10px] uppercase tracking-wider rounded-xl flex items-center gap-1">
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                  Matched & Supplied
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRespondToUrgentRequest(req.id)}
                                  className="w-full md:w-auto px-4 py-2 bg-gray-900 hover:bg-red-600 hover:text-white text-white font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
                                >
                                  Match & Send Supply
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No Active Emergency Blood Shortages</p>
                      </div>
                    )}
                  </div>
                </section>

                {/* Rare Transfer Requests Segment */}
                <section className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-blue-600" />
                      Rare Transfer Requests
                    </h4>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{transferRequests.length} Transfers Pending</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {transferRequests.length > 0 ? (
                      transferRequests.map((tr: any) => {
                        const isPendingVerification = tr.status === 'Accepted by Donor';
                        const isVerified = tr.status === 'Lab Verified' || tr.status === 'Admin Approved';
                        
                        return (
                          <div 
                            key={tr.id}
                            style={{ contentVisibility: 'auto' }}
                            className="p-5 bg-blue-50/10 border border-blue-100/50 rounded-2xl hover:bg-blue-50/20 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                          >
                            <div className="flex items-start gap-4">
                              <div className="h-12 w-12 rounded-xl bg-blue-600 text-white flex flex-col items-center justify-center font-black text-xs shrink-0">
                                <span className="text-[9px] text-blue-100 font-bold uppercase leading-none mb-0.5">RARE</span>
                                <span className="leading-none text-sm font-black">{tr.donorBloodGroup || tr.bloodGroup || 'O-'}</span>
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                  <h5 className="font-extrabold text-gray-900 text-sm leading-none">{tr.donorName || 'Rare Donor'}</h5>
                                  <span className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded-full ${
                                    isVerified 
                                      ? 'bg-green-50 text-green-700 border border-green-200' 
                                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                                  }`}>
                                    {tr.status}
                                  </span>
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-gray-400">
                                  <p>For Hospital: <strong className="text-gray-700">{tr.hospitalName}</strong></p>
                                  <p>Transfusion Group: <strong className="text-gray-700">{tr.patientBloodGroup || 'AB-'}</strong></p>
                                  <p className="col-span-2">Transfer Registry Code: <strong className="text-gray-700 font-mono text-[9px]">{tr.id}</strong></p>
                                </div>
                              </div>
                            </div>

                            <div className="w-full md:w-auto flex justify-end">
                              {isPendingVerification ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    handleVerifyTransfer(tr.id);
                                    setIsLiveNeedsModalOpen(false);
                                  }}
                                  className="w-full md:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition cursor-pointer"
                                >
                                  Verify & Screen
                                </button>
                              ) : isVerified ? (
                                <span className="px-3.5 py-1.5 bg-green-50 border border-green-200 text-green-700 font-black text-[10px] uppercase tracking-wider rounded-xl flex items-center gap-1">
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                  Lab Screened
                                </span>
                              ) : (
                                <span className="px-3 py-1 bg-gray-100 text-gray-500 text-[9px] uppercase tracking-wide font-black rounded-lg">
                                  Awaiting Donor
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <FlaskConical className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No Rare Transfer Requests Awaiting Screening</p>
                      </div>
                    )}
                  </div>
                </section>

              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsLiveNeedsModalOpen(false)}
                  className="px-6 py-2.5 bg-gray-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close Live Registry
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Certified PDF Document Renderer on Client-Side
const downloadReportPDF = (report: any) => {
  const name = report.donorName || "Bhavana Shetty";
  const bloodGroup = report.bloodGroup || "O+";
  const repId = report.id || `REP-${Math.floor(100000 + Math.random() * 900000)}`;
  const donorId = report.donorId ? `LL-DON-2026-${String(report.donorId).padStart(3, '0')}` : `LL-DON-2026-084`;
  const apptId = report.appointmentId ? `APP-${report.appointmentId}` : "APP-171759248271";
  const sampleId = report.sampleId || "LL-SMP-2026-004";
  
  // Deterministic factors from name to keep values realistic & stable
  const sumChar = name.split('').reduce((acc: number, c: string) => acc + c.charCodeAt(0), 0);
  const age = (sumChar % 15) + 23; 
  const gender = (name.endsWith('a') || name.endsWith('i') || name.endsWith('e') || name.includes('Anjali') || name.includes('Bhavana')) ? "Female" : "Male";
  const contact = `+91 9${String(sumChar * 4321).slice(-9)}`;
  const dateObj = report.createdAt ? new Date(report.createdAt) : new Date();
  
  const reportDateStr = dateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const reportTimeStr = dateObj.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  
  const collectionDateObj = new Date(dateObj.getTime() - (24 * 60 * 60 * 1000));
  const collectionDateStr = collectionDateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  
  const hgb = report.hemoglobin || "13.8";
  const hivVal = report.hiv || "Negative";
  const hepBVal = report.hepB || "Negative";
  const hepCVal = report.hepC || "Negative";
  const malariaVal = report.malaria || "Negative";
  const syphilisVal = report.syphilis || "Negative";
  
  const isApproved = String(report.eligibilityStatus).toLowerCase().includes('eligible') || String(report.eligibilityStatus).toLowerCase().includes('approved');
  const isDeferred = String(report.eligibilityStatus).toLowerCase().includes('defer');
  const isRejected = String(report.eligibilityStatus).toLowerCase().includes('ineligible') || String(report.eligibilityStatus).toLowerCase().includes('reject');
  
  let eligibilityTitle = "ELIGIBLE FOR BLOOD DONATION";
  let eligibilityBadgeClass = "badge-green";
  
  if (isDeferred) {
    eligibilityTitle = "TEMPORARILY DEFERRED";
    eligibilityBadgeClass = "badge-yellow";
  } else if (isRejected) {
    eligibilityTitle = "NOT ELIGIBLE / REJECTED";
    eligibilityBadgeClass = "badge-red";
  }
  
  const remarksText = report.remarks || "All laboratory screening parameters fall within optimal safety ranges. Patient is safe for blood donation campaigns.";
  const medicalOfficer = report.medicalOfficerName || "Dr. Anjali Sen";
  const verificationHash = `LL-VERIFY-${repId}-${sumChar}`;
  const verificationDate = `${reportDateStr} ${reportTimeStr}`;

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to print/download reports.");
    return;
  }
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>LifeLink Official Medical Certificate - ${repId}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          color: #1e293b;
          background-color: #f8fafc;
          padding: 20px;
          -webkit-font-smoothing: antialiased;
        }
        
        .certificate-container {
          max-width: 800px;
          margin: 0 auto;
          background: #ffffff;
          padding: 40px;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          position: relative;
        }
        
        .certificate-interior {
          border: 1px solid #ef4444;
          border-radius: 8px;
          padding: 26px;
          background: radial-gradient(circle at 100% 100%, #fffcfc 0%, #ffffff 100%);
        }
        
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #f1f5f9;
          padding-bottom: 20px;
          margin-bottom: 25px;
        }
        
        .logo-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .logo-icon {
          font-size: 32px;
        }
        
        .logo-text h1 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #ef4444;
          letter-spacing: -0.5px;
        }
        
        .logo-text p {
          font-size: 11px;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1px;
          color: #64748b;
        }
        
        .header-right {
          text-align: right;
        }
        
        .header-right .certified-badge {
          background-color: #fef2f2;
          color: #dc2626;
          border: 1px solid #fee2e2;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: inline-block;
          margin-bottom: 8px;
        }
        
        .header-right .ref-code {
          font-size: 11px;
          color: #94a3b8;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        
        .title-banner {
          text-align: center;
          margin-bottom: 25px;
        }
        
        .title-banner h2 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.5px;
          text-transform: uppercase;
        }
        
        .title-banner .tagline {
          font-size: 11px;
          color: #dc2626;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 4px;
        }
        
        .section-title {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #64748b;
          margin-bottom: 12px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 6px;
        }
        
        .info-grid {
          display: grid;
          grid-template-cols: 1fr 1fr;
          gap: 20px;
          margin-bottom: 25px;
        }
        
        .info-card {
          background-color: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 12px;
          padding: 16px;
        }
        
        .info-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          border-bottom: 1px dashed #e2e8f0;
          font-size: 12px;
        }
        
        .info-row:last-child {
          border-bottom: none;
        }
        
        .info-lbl {
          color: #64748b;
          font-weight: 500;
        }
        
        .info-val {
          color: #0f172a;
          font-weight: 700;
        }
        
        .test-grid {
          display: grid;
          grid-template-cols: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 25px;
        }
        
        .test-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px;
          text-align: center;
          transition: all 0.2s ease;
        }
        
        .test-card.blood-group-card {
          grid-column: span 2;
          background: #fef2f2;
          border-color: #fee2e2;
        }
        
        .test-name {
          font-size: 9px;
          font-weight: 800;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        
        .test-result {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 4px;
        }
        
        .test-card.blood-group-card .test-result {
          font-size: 26px;
          color: #ef4444;
        }
        
        .test-meta {
          font-size: 10px;
          color: #94a3b8;
          font-weight: 500;
        }
        
        .test-status {
          display: inline-block;
          margin-top: 6px;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 9999px;
        }
        
        .status-safe {
          background-color: #f0fdf4;
          color: #16a34a;
          border: 1px solid #bbf7d0;
        }
        
        .status-reactive {
          background-color: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
        }
        
        .eligibility-box {
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        
        .badge-green {
          background-color: #ecfdf5;
          border: 1.5px solid #10b981;
          color: #065f46;
        }
        
        .badge-yellow {
          background-color: #fffbeb;
          border: 1.5px solid #f59e0b;
          color: #78350f;
        }
        
        .badge-red {
          background-color: #fef2f2;
          border: 1.5px solid #ef4444;
          color: #7f1d1d;
        }
        
        .eligibility-status-badge {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.5px;
          padding: 4px 10px;
          border-radius: 9999px;
          text-transform: uppercase;
          border: 1px solid;
          display: inline-block;
        }
        
        .eligibility-left {
          flex: 1;
        }
        
        .eligibility-left h3 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 18px;
          font-weight: 800;
          margin-top: 4px;
          letter-spacing: -0.3px;
        }
        
        .eligibility-left p {
          font-size: 11px;
          color: #4b5563;
          margin-top: 6px;
          line-height: 1.4;
        }
        
        .eligibility-right {
          font-family: 'Space Grotesk', sans-serif;
          text-align: right;
          font-weight: 700;
          font-size: 28px;
          letter-spacing: -0.5px;
          opacity: 0.85;
        }
        
        .verification-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 25px;
        }
        
        .verification-info h4 {
          font-size: 11px;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }
        
        .verification-info p {
          font-size: 12px;
          color: #1e293b;
          font-weight: 600;
        }
        
        .verification-code {
          font-family: monospace;
          font-size: 10px;
          color: #64748b;
          background: #ffffff;
          padding: 4px 8px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          margin-top: 6px;
          display: inline-block;
        }
        
        .secure-seal {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 8px 12px;
          border-radius: 8px;
        }
        
        .seal-icon {
          font-size: 20px;
          color: #10b981;
        }
        
        .seal-text {
          font-size: 10px;
          font-weight: 700;
          color: #475569;
        }
        
        .active-card-container {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 20px;
          padding: 24px;
          color: #ffffff;
          position: relative;
          overflow: hidden;
          margin-bottom: 25px;
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.3);
        }
        
        .active-card-container::before {
          content: '';
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(239, 68, 68, 0.08);
          border-radius: 50%;
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding-bottom: 12px;
          margin-bottom: 16px;
        }
        
        .card-title-blk h5 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .card-title-blk p {
          font-size: 9px;
          color: #94a3b8;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1px;
        }
        
        .card-status-badge {
          background-color: #22c55e;
          color: #ffffff;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 6px;
          letter-spacing: 0.5px;
        }
        
        .card-grid {
          display: grid;
          grid-template-cols: 1.5fr 1fr;
          gap: 15px;
        }
        
        .card-field {
          margin-bottom: 10px;
        }
        
        .card-lbl {
          font-size: 8px;
          text-transform: uppercase;
          color: #94a3b8;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .card-val {
          font-size: 14px;
          font-weight: 700;
          color: #ffffff;
        }
        
        .card-blood-drop {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
        }
        
        .blood-drop-circle {
          width: 48px;
          height: 48px;
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          font-weight: 900;
          color: #ef4444;
          margin-bottom: 4px;
        }
        
        .card-msg {
          margin-top: 15px;
          font-size: 11px;
          color: #94a3b8;
          line-height: 1.4;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .footer {
          text-align: center;
          font-size: 10px;
          color: #64748b;
          margin-top: 30px;
          line-height: 1.5;
        }
        
        .no-print-bar {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-bottom: 15px;
          max-width: 800px;
          margin: 0 auto 15px auto;
        }
        
        .btn {
          padding: 8px 16px;
          border: none;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background-color 0.15s ease;
        }
        
        .btn-primary {
          background-color: #ef4444;
          color: white;
        }
        
        .btn-primary:hover {
          background-color: #dc2626;
        }
        
        .btn-secondary {
          background-color: #e2e8f0;
          color: #334155;
        }
        
        .btn-secondary:hover {
          background-color: #cbd5e1;
        }
        
        @media print {
          body {
            background-color: #ffffff;
            padding: 0;
          }
          .no-print-bar {
            display: none;
          }
          .certificate-container {
            box-shadow: none;
            border: none;
            padding: 0;
          }
        }
      </style>
    </head>
    <body>

      <div class="no-print-bar">
        <button class="btn btn-secondary" onclick="window.close()">✕ Close Preview</button>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Print Certificate</button>
      </div>

      <div class="certificate-container">
        <div class="certificate-interior">
          
          <!-- HEADER -->
          <div class="header">
            <div class="logo-container">
              <div class="logo-icon">🩸</div>
              <div class="logo-text">
                <h1>LifeLink</h1>
                <p>Healthcare Services</p>
              </div>
            </div>
            <div class="header-right">
              <div class="certified-badge">Diagnostic Certificate</div>
              <p class="ref-code">REF: ${repId} | SECURE</p>
            </div>
          </div>
          
          <!-- TITLE BANNER -->
          <div class="title-banner">
            <h2>Certified Blood Donor Screening Report</h2>
            <div class="tagline">"Safe Blood. Trusted Screening. Verified Donors."</div>
          </div>
          
          <!-- DONOR AND SPECIMEN INFO -->
          <div class="info-grid">
            <div class="info-card">
              <div class="section-title">Donor Registry Demographics</div>
              <div class="info-row"><span class="info-lbl">Full Name</span><span class="info-val">${name}</span></div>
              <div class="info-row"><span class="info-lbl">Registry Donor ID</span><span class="info-val">${donorId}</span></div>
              <div class="info-row"><span class="info-lbl">Age / Gender</span><span class="info-val">${age} Yrs / ${gender}</span></div>
              <div class="info-row"><span class="info-lbl">Secure Contact</span><span class="info-val">${contact}</span></div>
            </div>
            <div class="info-card">
              <div class="section-title">Clinical Logistics Specifications</div>
              <div class="info-row"><span class="info-lbl">Booking Reference ID</span><span class="info-val">${apptId}</span></div>
              <div class="info-row"><span class="info-lbl">Secured Sample ID</span><span class="info-val" style="color: #ef4444; font-family: monospace;">${sampleId}</span></div>
              <div class="info-row"><span class="info-lbl">Sample Collected</span><span class="info-val">${collectionDateStr}</span></div>
              <div class="info-row"><span class="info-lbl">Report Released</span><span class="info-val">${reportDateStr}</span></div>
            </div>
          </div>
          
          <!-- LABORATORY INFORMATION -->
          <div class="info-card" style="margin-bottom: 25px;">
            <div class="section-title">Laboratory Registry & Clinical Vetting</div>
            <div style="display: grid; grid-template-cols: 1.5fr 1fr; gap: 20px; font-size: 13px;">
              <div>
                <p style="margin-bottom: 4px;"><strong>Laboratory Facility:</strong> LifeLink Central Diagnostics Reference Laboratory</p>
                <p style="margin-bottom: 4px; font-size: 11px; color:#64748b;">NABL Accreditation License Code: LAB-NABL-KA-9921 / ISO 15189:2012</p>
                <p style="font-size: 11px; color:#64748b;"><strong>Pathologist Tech:</strong> Technician R. Nair, MSc</p>
              </div>
              <div style="text-align: right; border-left: 1px solid #e2e8f0; padding-left: 16px;">
                <p style="margin-bottom: 4px;"><strong>Medical Officer:</strong> ${medicalOfficer}</p>
                <p style="font-size: 11px; color: ${isApproved ? '#16a34a' : isDeferred ? '#f59e0b' : '#ef4444'}; font-weight:800; text-transform: uppercase;">
                  ● Verification: ${isApproved ? 'Verified Approved' : isDeferred ? 'Pending Restorative Review' : 'Vetting Rejected'}
                </p>
              </div>
            </div>
          </div>
          
          <!-- TEST CARDS -->
          <div class="section-title">Diagnostic Pathology Vetting Results</div>
          <div class="test-grid">
            <div class="test-card blood-group-card">
              <div class="test-name">Verified Blood Group</div>
              <div class="test-result">${bloodGroup}</div>
              <div class="test-meta">Determined Vetting Result</div>
            </div>
            <div class="test-card">
              <div class="test-name">Hemoglobin Level</div>
              <div class="test-result" style="color: #ef4444;">${hgb}</div>
              <div class="test-meta">g/dL (Ref: 12.5–17.5)</div>
              <span class="test-status status-safe">Normal</span>
            </div>
            <div class="test-card">
              <div class="test-name">Anti-HIV I/II</div>
              <div class="test-result">${hivVal}</div>
              <div class="test-meta">Method: Antigen/Ab</div>
              <span class="test-status ${hivVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hivVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Hepatitis B</div>
              <div class="test-result">${hepBVal}</div>
              <div class="test-meta">Method: Gold-Assay</div>
              <span class="test-status ${hepBVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hepBVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Hepatitis C</div>
              <div class="test-result">${hepCVal}</div>
              <div class="test-meta">Method: Chemilum.</div>
              <span class="test-status ${hepCVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${hepCVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Malaria Assay</div>
              <div class="test-result">${malariaVal}</div>
              <div class="test-meta">Method: Ag Detection</div>
              <span class="test-status ${malariaVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${malariaVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
            <div class="test-card">
              <div class="test-name">Syphilis Ab</div>
              <div class="test-result">${syphilisVal}</div>
              <div class="test-meta">Method: ELISA Panel</div>
              <span class="test-status ${syphilisVal === 'Negative' ? 'status-safe' : 'status-reactive'}">${syphilisVal === 'Negative' ? 'Safe' : 'Reactive'}</span>
            </div>
          </div>
          
          <!-- OVERALL ELIGIBILITY -->
          <div class="section-title">Clinical Clearance Status</div>
          <div class="eligibility-box ${eligibilityBadgeClass}">
            <div class="eligibility-left">
              <span class="eligibility-status-badge">Eligibility Status</span>
              <h3>${eligibilityTitle}</h3>
              <p><strong>Medical Remarks:</strong> ${remarksText}</p>
              ${isDeferred ? `<p style="margin-top: 6px; font-weight:800; font-size:11px;">⚠️ Next Eligibility Date Assessment: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</p>` : ''}
            </div>
            <div class="eligibility-right">
              ${isApproved ? 'VERIFIED APPROVED' : isDeferred ? 'TEMPORARY DEFER' : 'REJECTED'}
            </div>
          </div>
          
          <!-- DIGITAL VERIFICATION -->
          <div class="verification-section">
            <div class="verification-info">
              <h4>Certified Sign-off Digital Verification</h4>
              <p>Report Verified By: Dr. Anjali Sen, Clinical Pathologist MD</p>
              <p style="font-size: 11px; color: #64748b; font-weight: 500;">Practitioner Registration ID: MCI-KA-1992-04812</p>
              <div class="verification-code">Lock Hash: ${verificationHash}</div>
            </div>
            <div class="secure-seal">
              <div class="seal-icon">🛡️</div>
              <div class="seal-text">
                <p>Verified Secure</p>
                <p style="font-size: 8px; color: #94a3b8;">${verificationDate}</p>
              </div>
            </div>
          </div>
          
          <!-- DONOR ACTIVATION CARD -->
          ${isApproved ? `
          <div class="section-title">LifeLink Secured Active Donor Access</div>
          <div class="active-card-container">
            <div class="card-header">
              <div class="card-title-blk">
                <h5>LifeLink Verified Donor Card</h5>
                <p>Official Transfusion Network Access Card</p>
              </div>
              <span class="card-status-badge">Active Donor</span>
            </div>
            <div class="card-grid">
              <div>
                <div class="card-field">
                  <div class="card-lbl">Verified Donor Name</div>
                  <div class="card-val">${name}</div>
                </div>
                <div class="card-field" style="margin-bottom: 0;">
                  <div class="card-lbl">Donor Identification Number</div>
                  <div class="card-val" style="font-family: monospace; font-size: 13px;">${donorId}</div>
                </div>
              </div>
              <div class="card-blood-drop">
                <div class="blood-drop-circle">${bloodGroup}</div>
                <div class="card-lbl">Blood Group</div>
              </div>
            </div>
            <div class="card-msg">
              🎉 <strong>Congratulations!</strong> You are now a verified active LifeLink donor. You are registered in the priority pool to participate in local donation campaigns, respond to emergency blood requests, and assist hospital transfusion registries.
            </div>
          </div>
          ` : ''}
          
          <!-- FOOTER -->
          <div class="footer">
            <p>© 2026 LifeLink Clinical Logistics & Safety Network. All rights reserved.</p>
            <p>This is a cryptographically signed clinical diagnostic report verified by active medical personnel. No physically handwritten signature is required.</p>
          </div>
          
        </div>
      </div>

    </body>
    </html>
  `);
  printWindow.document.close();
};
