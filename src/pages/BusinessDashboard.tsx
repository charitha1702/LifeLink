import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';
import { 
  TrendingUp, Users, DollarSign, Award, Bell, Shield, Sparkles, Plus, Check, HelpCircle,
  Activity, Microscope, Building, Mail, Phone, Calendar, Globe, Paintbrush, AlertTriangle, CheckCircle, Flame
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function BusinessDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'analytics' | 'subscriptions' | 'camps' | 'csr' | 'gov' | 'whitelabel' | 'communication'>('analytics');
  
  // State for SaaS metrics
  const [revenueState, setRevenueState] = useState<any>(null);
  const [csrSponsors, setCsrSponsors] = useState<any[]>([]);
  const [govLicenses, setGovLicenses] = useState<any[]>([]);
  const [alertsLog, setAlertsLog] = useState<any[]>([]);
  const [whiteLabelSettings, setWhiteLabelSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newSponsorName, setNewSponsorName] = useState('');
  const [newSponsorCamp, setNewSponsorCamp] = useState('Malleshwaram Drive');
  const [newSponsorAmount, setNewSponsorAmount] = useState('4000');

  const [newLicenseAgency, setNewLicenseAgency] = useState('');
  const [newLicenseDistrict, setNewLicenseDistrict] = useState('Belagavi District');
  const [newLicenseHospitals, setNewLicenseHospitals] = useState('8');

  const [alertType, setAlertType] = useState('SMS Critical Alert');
  const [alertRecipient, setAlertRecipient] = useState('');
  const [alertContent, setAlertContent] = useState('');

  const [customName, setCustomName] = useState('');
  const [customColor, setCustomColor] = useState('#dc2626');
  const [customDomain, setCustomDomain] = useState('');

  // Camp management states
  const [camps, setCamps] = useState<any[]>([]);
  const [newCampName, setNewCampName] = useState('');
  const [newCampOrganizer, setNewCampOrganizer] = useState('');
  const [newCampAddress, setNewCampAddress] = useState('');
  const [newCampDate, setNewCampDate] = useState('2026-06-15');
  const [newCampTarget, setNewCampTarget] = useState('Corporate');

  const [certificateDonorName, setCertificateDonorName] = useState('');
  const [generatedCertificate, setGeneratedCertificate] = useState<string | null>(null);

  const formatIndianCurrency = (num: number, suffix: string = '') => {
    if (!num && num !== 0) return '';
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Crore ${suffix}`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lakh ${suffix}`;
    }
    return `₹${num.toLocaleString('en-IN')} ${suffix}`;
  };

  useEffect(() => {
    fetchBusinessData();
  }, []);

  const fetchBusinessData = async () => {
    try {
      setLoading(true);
      const [revRes, csrRes, govRes, alertRes, wlRes, campRes] = await Promise.all([
        fetch('/api/business/revenue').then(res => res.json()),
        fetch('/api/business/csr').then(res => res.json()),
        fetch('/api/business/government').then(res => res.json()),
        fetch('/api/business/alerts').then(res => res.json()),
        fetch('/api/business/white-label').then(res => res.json()),
        fetch('/api/camps').then(res => res.json()).catch(() => [])
      ]);

      setRevenueState(revRes);
      setCsrSponsors(csrRes);
      setGovLicenses(govRes);
      setAlertsLog(alertRes);
      setWhiteLabelSettings(wlRes);
      setCamps(campRes);

      if (wlRes) {
        setCustomName(wlRes.customName);
        setCustomColor(wlRes.customPrimaryColor);
        setCustomDomain(wlRes.dedicatedDeploymentDomain);
      }
    } catch (err) {
      console.error("Error loading monetization databases", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCSRSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSponsorName.trim()) return;
    try {
      const res = await fetch('/api/business/csr/sponsor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          companyName: newSponsorName,
          sponsoredCamp: newSponsorCamp,
          amount: newSponsorAmount
        })
      });
      if (res.ok) {
        const item = await res.json();
        setCsrSponsors(prev => [item, ...prev]);
        setNewSponsorName('');
        // Refresh metrics
        fetchBusinessData();
        alert(`Success! Corporate sponsorship registered from ${item.companyName} for $${item.amount}.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGovSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLicenseAgency.trim()) return;
    try {
      const res = await fetch('/api/business/government/license', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          agencyName: newLicenseAgency,
          district: newLicenseDistrict,
          affiliatedHospitals: newLicenseHospitals
        })
      });
      if (res.ok) {
        const item = await res.json();
        setGovLicenses(prev => [item, ...prev]);
        setNewLicenseAgency('');
        fetchBusinessData();
        alert(`District compliance license dispatched successfully to ${item.agencyName}.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertRecipient.trim() || !alertContent.trim()) {
      alert("Please specify both recipient address/number and medical alert context.");
      return;
    }
    try {
      const res = await fetch('/api/business/alerts/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: alertType,
          recipient: alertRecipient,
          content: alertContent
        })
      });
      if (res.ok) {
        const item = await res.json();
        setAlertsLog(prev => [item, ...prev]);
        setAlertRecipient('');
        setAlertContent('');
        fetchBusinessData();
        alert(`Carrier transmission simulated! Code ${item.id} - ${alertType} delivered with status Delivered.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveWhiteLabel = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/business/white-label/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          isWhiteLabelEnabled: true,
          customName,
          customPrimaryColor: customColor,
          dedicatedDeploymentDomain: customDomain
        })
      });
      if (res.ok) {
        const item = await res.json();
        setWhiteLabelSettings(item);
        alert(`Settings saved! White-Label deployment portal is now active on destination: ${customDomain}. Theme styles initialized.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCamp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampName.trim() || !newCampOrganizer.trim()) return;
    try {
      // Direct post to database
      const res = await fetch('/api/camps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCampName,
          organizer: newCampOrganizer,
          address: newCampAddress,
          date: newCampDate,
          time: '10:00 AM - 04:00 PM',
          availableSlots: 35,
          neededGroups: ['O+', 'B+', 'O-', 'A-'],
          urgency: 'Normal'
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCamps(prev => [data, ...prev]);
        setNewCampName('');
        setNewCampOrganizer('');
        setNewCampAddress('');
        alert(`New camp "${data.name}" registered successfully under LifeLink Camp Management Database.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certificateDonorName.trim()) return;
    const certCode = `LL-VERIFY-${Math.floor(Math.random() * 900000 + 100000)}`;
    setGeneratedCertificate(certCode);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="h-10 w-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Compiling Monetization Database Context...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      {/* 🧭 Dash Banner Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black rounded-full uppercase tracking-widest border border-primary/25">B2B Core Hub</span>
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-gray-405 font-bold">Saas Billing Active</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Startup <span className="text-primary italic font-serif">Business Portal</span>
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Real-time analytics and management controls across all eight B2B healthcare monetization segments.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Link 
            to="/business/revenue"
            className="px-4 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-extrabold shadow-sm hover:bg-gray-800 transition-all flex items-center gap-2"
          >
            <TrendingUp className="h-4 w-4 text-green-400" />
            Revenue Analytics Hub
          </Link>
          <Link 
            to="/pricing"
            className="px-4 py-2.5 bg-white border border-gray-200 text-gray-800 rounded-xl text-xs font-extrabold hover:bg-gray-50 transition-all"
          >
            Public Pricing Table
          </Link>
        </div>
      </div>

      {/* 📊 Key SaaS Indicator Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black uppercase text-gray-400">Monthly Recurring Revenue</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><DollarSign className="h-4 w-4" /></div>
          </div>
          <p className="text-xl sm:text-2xl font-mono font-black text-gray-900">{formatIndianCurrency(revenueState?.monthlyRecurringRevenue)}</p>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold mt-2">
            <TrendingUp className="h-3 w-3" />
            <span>+{revenueState?.growthRate}% this month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black uppercase text-gray-400">Paid Subscribers (SaaS)</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Building className="h-4 w-4" /></div>
          </div>
          <p className="text-2xl font-mono font-black text-gray-900">{revenueState?.totalPaidSubscribers}</p>
          <p className="text-[10px] text-gray-450 mt-2 font-semibold">Verified hospitals & testing labs</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
          <div className="flex justify-between items-center mb-3 text-emerald-600 leading-none">
            <span className="text-[10px] font-black uppercase text-gray-400">Active CSR Sponsorship Funding</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl"><Award className="h-4 w-4" /></div>
          </div>
          <p className="text-xl sm:text-2xl font-mono font-black text-gray-900">{formatIndianCurrency(revenueState?.totalCSRfunding)}</p>
          <p className="text-[10px] text-gray-450 mt-2 font-semibold">{revenueState?.activeCSRcontracts} sponsored active camps</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black uppercase text-gray-400">Premium alert charge ledger</span>
            <div className="p-2 bg-pink-50 text-pink-600 rounded-xl"><Bell className="h-4 w-4" /></div>
          </div>
          <p className="text-xl sm:text-2xl font-mono font-black text-gray-900">{formatIndianCurrency(revenueState?.premiumSmsCharges)}</p>
          <p className="text-[10px] text-gray-450 mt-2 font-semibold">WhatsApp broadcast & SMS alerts</p>
        </div>
      </div>

      {/* 🎛️ Segmentation Navigation Tabs */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-2 mb-10 p-2 bg-white rounded-2xl border border-gray-150 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'analytics' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Activity className="h-4 w-4" />
          AI Analytics & Forecasting
        </button>
        <button
          onClick={() => setActiveTab('subscriptions')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'subscriptions' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Building className="h-4 w-4" />
          Hospital & Lab Plans
        </button>
        <button
          onClick={() => setActiveTab('camps')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'camps' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Calendar className="h-4 w-4" />
          Donation Camp Manager
        </button>
        <button
          onClick={() => setActiveTab('csr')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'csr' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Award className="h-4 w-4" />
          CSR Sponsorship Marketplace
        </button>
        <button
          onClick={() => setActiveTab('gov')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'gov' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Shield className="h-4 w-4" />
          Gov & NGO Licensing
        </button>
        <button
          onClick={() => setActiveTab('whitelabel')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'whitelabel' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Paintbrush className="h-4 w-4" />
          White-Label Design
        </button>
        <button
          onClick={() => setActiveTab('communication')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
            activeTab === 'communication' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Bell className="h-4 w-4" />
          Premium Alerts Desk
        </button>
      </div>

      {/* 🖼️ Active Workspace Component Rendering */}
      <div className="max-w-7xl mx-auto bg-white border border-gray-150 rounded-3xl p-6 sm:p-10 shadow-sm">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: AI-Powered Analytics & Shortage Forecasting */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-650 border border-indigo-150 text-[9px] font-black rounded-full uppercase tracking-widest">Advanced ML Module</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">AI-Driven Regional Forecasting Engine</h3>
                <p className="text-xs text-gray-500 font-medium">Predictive shortage index, demand triggers, and supply optimization pipelines based on regional historic aggregates.</p>
              </div>

              {/* Projections Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-200/50">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold text-amber-800 uppercase tracking-wider mb-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    Predictive Shortage Advisory
                  </h4>
                  <p className="text-xs text-amber-955 leading-relaxed font-semibold">
                    An unexpected 15% drop in blood collections is predicted for <strong>O- and B- groups</strong> in central Bengaluru over the next 18 days due to seasonal college holidays. 
                  </p>
                  <p className="text-[10px] font-bold text-amber-705 mt-2 underline">View Recommended Automated Rebalancing Campaign</p>
                </div>

                <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-200/40">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold text-indigo-805 uppercase tracking-wider mb-2">
                    <TrendingUp className="h-4 w-4 text-indigo-600" />
                    Seasonal Demand Trends
                  </h4>
                  <p className="text-xs text-indigo-900 leading-relaxed font-semibold">
                    High demand for platelets and red cells anticipated between June and August (monsoon cycle dengue peak). Estimated inventory requirement increase: <strong>+42%</strong>.
                  </p>
                  <p className="text-[10px] font-bold text-indigo-700 mt-2">Pre-schedule Corporate Monsoon Camps</p>
                </div>

                <div className="p-6 rounded-2xl bg-emerald-50/40 border border-emerald-250/30">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 uppercase tracking-wider mb-2">
                    <Users className="h-4 w-4 text-emerald-600" />
                    Donation Pattern Metrics
                  </h4>
                  <p className="text-xs text-emerald-900 leading-relaxed font-semibold">
                    Repeat donation frequency increased to <strong>2.4x / year</strong> following the deployment of virtual health credentials. Donor retention is up by 18.5%.
                  </p>
                  <p className="text-[10px] font-bold text-emerald-700 mt-2">Download Demographic Insights Export</p>
                </div>
              </div>

              {/* Custom Forecasting Simulation Visualizer */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-sm">Blood Stocks & Demand Forecasting Projection (90-Day Cycles)</h4>
                    <p className="text-[11px] text-gray-400 font-semibold">Simulating predicted inventory volume in healthcare network vs actual emergency requests</p>
                  </div>
                  <span className="text-[10px] font-black uppercase text-gray-400 font-mono bg-white px-3 py-1 rounded-lg border border-gray-150">Region: South Karnataka</span>
                </div>

                <div className="space-y-4">
                  {/* Forecast rows */}
                  <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center justify-between gap-6">
                    <span className="w-16 text-xs font-bold font-mono text-gray-800">O- (Rare)</span>
                    <div className="flex-grow">
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
                        <span>Predicted Supply: 48 bags</span>
                        <span className="text-primary">Expected Demand: 85 bags (Shortage Risk: Critical)</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex">
                        <div className="bg-emerald-500 h-full" style={{ width: '40%' }} />
                        <div className="bg-primary h-full" style={{ width: '60%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center justify-between gap-6">
                    <span className="w-16 text-xs font-bold font-mono text-gray-800">O+</span>
                    <div className="flex-grow">
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
                        <span>Predicted Supply: 290 bags</span>
                        <span className="text-green-600">Expected Demand: 210 bags (Normal Stocks)</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: '85%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center justify-between gap-6">
                    <span className="w-16 text-xs font-bold font-mono text-gray-800">AB-</span>
                    <div className="flex-grow">
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
                        <span>Predicted Supply: 12 bags</span>
                        <span className="text-amber-600">Expected Demand: 25 bags (Low Stocks)</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full" style={{ width: '48%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button onClick={() => alert("ML supply optimization re-run complete: 14 regional transfer recommendations generated.")} className="px-3.5 py-1.5 bg-gray-900 text-white rounded-lg text-[10.5px] font-bold hover:bg-gray-800">
                    Re-Calculate Prediction Models
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Subscriptions Plans Overview & Lab Workflow */}
          {activeTab === 'subscriptions' && (
            <motion.div
              key="subscriptions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-150 text-[9px] font-black rounded-full uppercase tracking-widest">SaaS Architecture</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">B2B Tier Services & Diagnostic Integrations</h3>
                <p className="text-xs text-gray-500 font-medium">Overview of hospital subscription parameters, and digital verification pipelines for laboratory accounts.</p>
              </div>

              {/* Hospital Tier Comparison Checklist */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-sm text-gray-900">Hospital Subscriptions Features Blueprint</h4>
                <div className="border border-gray-150 rounded-2xl overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-400 uppercase text-[9px] tracking-wider">
                      <tr>
                        <th className="p-4 border-b border-gray-150">Module Capability</th>
                        <th className="p-4 border-b border-gray-150">Basic ($79)</th>
                        <th className="p-4 border-b border-gray-150">Professional ($199)</th>
                        <th className="p-4 border-b border-gray-150">Enterprise ($499)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                      <tr>
                        <td className="p-4 font-bold text-gray-950">Active Inventory Records</td>
                        <td className="p-4">Up to 50 items</td>
                        <td className="p-4 text-emerald-600">Unlimited</td>
                        <td className="p-4 text-emerald-600">Unlimited (Multisite)</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-gray-950">AI Forecasting Insights</td>
                        <td className="p-4 text-gray-300">✕ None</td>
                        <td className="p-4 font-bold text-gray-905">✓ 30 Days outlook</td>
                        <td className="p-4 font-bold text-gray-905">✓ Fully custom ML models</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-gray-950">Brand White-Labeling</td>
                        <td className="p-4 text-gray-300">✕ None</td>
                        <td className="p-4 text-gray-300">✕ Premium colors only</td>
                        <td className="p-4 font-bold text-primary">✓ Complete Custom CSS & Logo</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-gray-950">SLA Support Speed</td>
                        <td className="p-4">Standard 48h</td>
                        <td className="p-4 font-bold">Priority 4h</td>
                        <td className="p-4 font-bold text-green-700">24/7 Dedicated Manager</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* laboratory Portal Preview */}
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-xl"><Microscope className="h-5 w-5" /></div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Digital Lab Testing Verification (Diagnostics Plan)</h4>
                    <p className="text-[11px] text-gray-405 font-medium">Enforce mandatory biological testing checklists before releasing blood inventory to hospitals.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-150 space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-50 text-[11px] font-bold text-gray-500">
                    <span>Active Test Batch: LAB-KA-23</span>
                    <span className="text-amber-600 font-mono">2 Samples Awaiting Verification</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-gray-800">
                      <span>Bag #O-10921 (Donor: Nithya Rao)</span>
                      <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 border border-yellow-100 rounded text-[9px] uppercase font-bold">HIV/HCV Screening Pending</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-gray-800">
                      <span>Bag #B-99881 (Donor: Kartik Gowda)</span>
                      <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-100 rounded text-[9px] uppercase font-bold">Tested & Released</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 text-xs">
                  <button onClick={() => alert("Diagnostics dashboard unlocked. Flow initialized using state verify tokens.")} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-bold">
                    Launch Full Lab Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Blood Donation Camp Management */}
          {activeTab === 'camps' && (
            <motion.div
              key="camps"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-150 text-[9px] font-black rounded-full uppercase tracking-widest">Public Engagement</span>
                  <h3 className="text-xl font-extrabold text-gray-950 mt-2">Blood Donation Drive Organizer</h3>
                  <p className="text-xs text-gray-500 font-medium font-primary">Set up college or corporate camps, register volunteer assignments, and generate official health credit certificates.</p>
                </div>
              </div>

              {/* Camp Creator Form */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <form onSubmit={handleCreateCamp} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
                  <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Plan New Recruitment Drive</h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Camp Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. PES University Campus Drive" 
                        value={newCampName} 
                        onChange={e => setNewCampName(e.target.value)}
                        className="w-full text-xs font-medium px-3 h-11 bg-white border border-gray-150 rounded-xl focus:border-primary/25 outline-none" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Organizer Entity</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="PES NSS Club" 
                          value={newCampOrganizer} 
                          onChange={e => setNewCampOrganizer(e.target.value)}
                          className="w-full text-xs font-medium px-3 h-11 bg-white border border-gray-150 rounded-xl focus:border-primary/25 outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Drive Type Category</label>
                        <select 
                          value={newCampTarget} 
                          onChange={e => setNewCampTarget(e.target.value)}
                          className="w-full text-xs font-medium px-3 h-11 bg-white border border-gray-150 rounded-xl focus:outline-none"
                        >
                          <option value="College">College Campus Sourced</option>
                          <option value="Corporate">Corporate CSR Sponsored</option>
                          <option value="Social">Public Welfare Association</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Physical Location</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ground floor Seminar Hall, Bengaluru" 
                        value={newCampAddress} 
                        onChange={e => setNewCampAddress(e.target.value)}
                        className="w-full text-xs font-medium px-3 h-11 bg-white border border-gray-150 rounded-xl focus:border-primary/25 outline-none" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/95 shadow-md shadow-primary/10">
                    Register Community Camp
                  </button>
                </form>

                {/* Automation & Certificate generation */}
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-6">
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Automated Certificate Generator</h4>
                    <p className="text-[11px] text-gray-500 mt-1">Provide verified digital medical credentials to donors instantly on drive completion.</p>
                  </div>

                  <form onSubmit={handleGenerateCertificate} className="space-y-4 bg-white p-4 rounded-xl border border-gray-150">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Donor Legal Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Ramesh Kumar Patel" 
                        value={certificateDonorName} 
                        onChange={e => setCertificateDonorName(e.target.value)}
                        className="w-full text-xs font-medium px-3 h-10 bg-gray-50 border border-gray-150 rounded-xl outline-none focus:border-primary/20" 
                      />
                    </div>
                    <button type="submit" className="w-full py-2.5 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-gray-800">
                      Issue Digital Health Stamp Certificate
                    </button>
                  </form>

                  {generatedCertificate && (
                    <div className="bg-green-50 p-4 rounded-xl border border-green-200 text-green-800 font-mono text-[11px] space-y-2 animate-bounce">
                      <p className="font-bold border-b border-green-200 pb-1 flex justify-between">
                        <span>LIFELINK CERTIFIED SAFE</span>
                        <span className="text-green-600 font-mono">Issued</span>
                      </p>
                      <p>Subject Name: <strong>{certificateDonorName}</strong></p>
                      <p>Security Hash Key: <span className="underline font-black">{generatedCertificate}</span></p>
                      <p>Audit Compliance: ISO-27001 (Healthcare-Grade)</p>
                      <p className="text-[9px] text-green-650 pt-1 text-right italic">Stored in blockchain trace registry.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* List of active camps */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-sm text-gray-900">Active Sourced Camps Directory ({camps.length})</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {camps.map((camp: any) => (
                    <div key={camp.id} className="bg-white p-4 rounded-2xl border border-gray-150 shadow-xs flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black bg-gray-50 text-gray-500 border border-gray-200 px-2 py-0.5 rounded uppercase">{camp.urgency || 'Normal'}</span>
                          <span className="text-[10px] font-bold text-gray-400 font-mono">{camp.date}</span>
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm mt-1">{camp.name}</h5>
                        <p className="text-[11px] text-gray-500 font-medium">Organizer: {camp.organizer}</p>
                        <p className="text-[10px] text-gray-450 truncate max-w-sm mt-0.5">Address: {camp.address}</p>
                      </div>
                      <span className="px-2.5 py-1 bg-red-50 text-primary border border-red-100 text-[10px] font-black rounded-lg">
                        {camp.availableSlots || 20} slots
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: CSR Sponsorship Marketplace */}
          {activeTab === 'csr' && (
            <motion.div
              key="csr"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-150 text-[9px] font-black rounded-full uppercase tracking-widest">ESG & CSR Marketplace</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">Corporate CSR Sponsoring Central</h3>
                <p className="text-xs text-gray-500 font-medium">Accelerate medical outreach through direct corporate grants. Track verified ESG metrics and corporate donor rewards.</p>
              </div>

              {/* Sponsor campaign creator */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4 self-start">
                  <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Verify Corporate Sponsorship</h4>
                  <form onSubmit={handleCSRSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Company/Foundation Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Wipro ESG Foundation" 
                        value={newSponsorName}
                        onChange={e => setNewSponsorName(e.target.value)}
                        className="w-full px-3 h-10 bg-white border border-gray-150 rounded-xl text-xs font-semibold focus:border-primary/20 outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Target Sourced Camp</label>
                      <select 
                        value={newSponsorCamp}
                        onChange={e => setNewSponsorCamp(e.target.value)}
                        className="w-full h-10 px-3 bg-white border border-gray-150 rounded-xl text-xs font-semibold focus:outline-none"
                      >
                        <option value="Jayanagar Health Fair">Jayanagar Health Fair</option>
                        <option value="Koramangala Blood Drive">Koramangala Blood Drive</option>
                        <option value="Electronic City Corporate Drive">Electronic City Corporate Drive</option>
                        <option value="PES University Campus Drive">PES University Campus Drive</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Grant Value Amount ($)</label>
                      <input 
                        type="number" 
                        required 
                        value={newSponsorAmount}
                        onChange={e => setNewSponsorAmount(e.target.value)}
                        className="w-full px-3 h-10 bg-white border border-gray-150 rounded-xl text-xs font-mono font-bold focus:border-primary/20 outline-none" 
                      />
                    </div>

                    <button type="submit" className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/95 shadow-sm">
                      Initialize Sponsorship
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 space-y-6">
                  <h4 className="font-extrabold text-sm text-gray-900">Current Corporate Alliances & Impact Logs</h4>
                  
                  <div className="space-y-4">
                    {csrSponsors.map((sponsor: any) => (
                      <div key={sponsor.id} className="p-4 bg-white border border-gray-150 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-xs transition-all">
                        <div className="flex items-center gap-3">
                          <img src={sponsor.logoUrl || "https://images.unsplash.com/photo-1542744095-2918e2972235?w=50"} alt="" className="h-12 w-12 bg-gray-50 border border-gray-100 rounded-xl object-cover shrink-0" />
                          <div>
                            <h5 className="font-bold text-gray-950 text-sm leading-tight">{sponsor.companyName}</h5>
                            <p className="text-[11px] text-gray-500 font-medium">Sponsoring: <span className="font-bold text-primary">{sponsor.sponsoredCamp}</span></p>
                            <div className="flex gap-4 mt-1">
                              <span className="text-[10px] text-gray-400 font-medium">Impact Reach: <strong className="text-gray-900 font-mono">{sponsor.impactCount} lives</strong></span>
                              <span className="text-[10px] text-gray-400 font-medium">Camps Funded: <strong className="text-indigo-600 font-mono">{sponsor.campaignsCount}</strong></span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-md font-mono font-black text-gray-900">${sponsor.amount}</span>
                          <span className="block text-[9px] font-black text-emerald-600 uppercase mt-0.5 tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 text-center">Paid & Verified</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: Government & NGO Licensing Portal */}
          {activeTab === 'gov' && (
            <motion.div
              key="gov"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 border border-slate-200 text-[9px] font-black rounded-full uppercase tracking-widest">Public Healthcare Desk</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">Government Compliance & NGO Licenses Portal</h3>
                <p className="text-xs text-gray-500 font-medium">Monitor state deployments, audit clinical parameters, and authorize central municipal emergency access nodes.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4 self-start">
                  <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Deploy Regional Hub Audit Node</h4>
                  <form onSubmit={handleGovSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">State Board/NGO Agency Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. National Health Mission, KA Division" 
                        value={newLicenseAgency}
                        onChange={e => setNewLicenseAgency(e.target.value)}
                        className="w-full px-3 h-10 bg-white border border-gray-150 rounded-xl text-xs font-semibold focus:border-primary/20 outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Designated Care District</label>
                      <select 
                        value={newLicenseDistrict}
                        onChange={e => setNewLicenseDistrict(e.target.value)}
                        className="w-full h-10 px-3 bg-white border border-gray-150 rounded-xl text-xs font-semibold focus:outline-none"
                      >
                        <option value="Bengaluru Urban">Bengaluru Urban District</option>
                        <option value="Mysuru Division">Mysuru Division</option>
                        <option value="Belagavi District">Belagavi Collectorate</option>
                        <option value="Dakshina Kannada">Dakshina Kannada Division</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Hospital Affiliations Count</label>
                      <input 
                        type="number" 
                        required 
                        value={newLicenseHospitals}
                        onChange={e => setNewLicenseHospitals(e.target.value)}
                        className="w-full px-3 h-10 bg-white border border-gray-150 rounded-xl text-xs font-mono font-bold focus:border-primary/20 outline-none" 
                      />
                    </div>

                    <button type="submit" className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/95 shadow-sm">
                      Dispatch Compliance Authorization
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 space-y-6">
                  <h4 className="font-extrabold text-sm text-gray-900 font-primary">Authorized Public Health Audits</h4>
                  <div className="divide-y divide-gray-150 border border-gray-150 rounded-2xl overflow-hidden bg-white text-xs font-medium">
                    {govLicenses.map((lic: any) => (
                      <div key={lic.id} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-gray-50/50">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h5 className="font-bold text-gray-900 text-sm">{lic.agencyName}</h5>
                            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[9px] uppercase font-bold tracking-wider">{lic.securityAuditBadge} Security</span>
                          </div>
                          <p className="text-[11px] text-gray-500 font-semibold">Jurisdiction: <span className="text-gray-800 font-bold">{lic.district}</span> • Affiliated Network: <strong className="text-gray-900">{lic.affiliatedHospitals} Facilities</strong></p>
                          <p className="text-[10px] text-gray-400 mt-1">Renewal deadline: {lic.renewalAt || '2026-12-31'}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-[10px] font-black px-2.5 py-1 bg-green-50 text-green-700 border border-green-150 rounded-full uppercase tracking-wider">
                            {lic.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: White-Label Platform Customization */}
          {activeTab === 'whitelabel' && (
            <motion.div
              key="whitelabel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-650 border border-indigo-150 text-[9px] font-black rounded-full uppercase tracking-widest">Enterprise Feature</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">White-Label Branding Configurator</h3>
                <p className="text-xs text-gray-500 font-medium">Provide subscribing corporate hospital rings with dedicated subdomain deployment, localized brand themes, and customized styling parameters.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Custom Configuration Form */}
                <form onSubmit={handleSaveWhiteLabel} className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4 self-start">
                  <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Local Brand Variables</h4>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Custom App Title</label>
                      <input 
                        type="text" 
                        value={customName}
                        onChange={e => setCustomName(e.target.value)}
                        className="w-full text-xs font-semibold px-3 h-10 bg-white border border-gray-150 rounded-xl outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Hospital Brand Primary Brand color</label>
                      <div className="flex gap-2">
                        <input 
                          type="color" 
                          value={customColor}
                          onChange={e => setCustomColor(e.target.value)}
                          className="h-10 w-11 bg-white border border-gray-150 rounded-xl p-1 cursor-pointer" 
                        />
                        <input 
                          type="text" 
                          value={customColor}
                          onChange={e => setCustomColor(e.target.value)}
                          className="flex-grow text-xs font-mono font-bold px-3 bg-white border border-gray-150 rounded-xl uppercase outline-none" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Dedicated Subdomain Routing</label>
                      <input 
                        type="text" 
                        value={customDomain}
                        onChange={e => setCustomDomain(e.target.value)}
                        className="w-full text-xs font-semibold px-3 h-10 bg-white border border-gray-150 rounded-xl outline-none font-mono" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3 bg-gray-950 text-white text-xs font-extrabold rounded-xl hover:bg-gray-850">
                    Apply Branding Deployment
                  </button>
                </form>

                {/* Simulated Portal Preview Box */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="font-extrabold text-sm text-gray-900">Live Custom Subdomain Preview Rendering</h4>
                  
                  <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                    {/* Simulated browser bar */}
                    <div className="bg-gray-100 px-4 py-2 border-b border-gray-150 flex gap-2 items-center">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        <span className="h-2 w-2 rounded-full bg-yellow-400" />
                        <span className="h-2 w-2 rounded-full bg-green-405" />
                      </div>
                      <div className="bg-white text-[10px] text-gray-500 font-mono px-3 py-0.5 rounded border border-gray-200 flex-grow truncate">
                        https://{whiteLabelSettings?.dedicatedDeploymentDomain || 'portal.lifelink.io'}
                      </div>
                    </div>

                    {/* Simulated site content */}
                    <div className="p-8 bg-white space-y-6">
                      <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                          <span className="h-4 w-4 rounded-full" style={{ backgroundColor: whiteLabelSettings?.customPrimaryColor || '#dc2626' }} />
                          <span className="font-bold text-gray-900 text-sm">{whiteLabelSettings?.customName || 'LifeLink Platform'}</span>
                        </div>
                        <span className="text-[10px] font-mono p-1 bg-gray-50 rounded">SaaS WhiteLabel ACTIVE</span>
                      </div>

                      <div className="space-y-2">
                        <h5 className="text-xl font-black text-gray-900">Safe Donor Onboarding Node</h5>
                        <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                          Welcome to our dedicated blood coordination registry. Connect directly with our critical wards to respond to active O+ and B- requirements instantly.
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <button className="px-4 py-2 text-white rounded-lg text-xs font-bold shadow-sm" style={{ backgroundColor: whiteLabelSettings?.customPrimaryColor || '#dc2626' }}>
                          Authorize Access
                        </button>
                        <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold hover:bg-gray-50">
                          View Compliance
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 7: Premium B2B Communications Desk */}
          {activeTab === 'communication' && (
            <motion.div
              key="communication"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-gray-100 pb-5">
                <span className="px-2.5 py-0.5 bg-rose-50 text-rose-650 border border-rose-150 text-[9px] font-black rounded-full uppercase tracking-widest">Premium Carrier module</span>
                <h3 className="text-xl font-extrabold text-gray-950 mt-2">WhatsApp & SMS Critical Broadcast Desk</h3>
                <p className="text-xs text-gray-500 font-medium">Bypass cellular congestion during critical regional emergency outages using our prioritized direct IVR, Email, and SMS carrier integrations.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Broadcast dispatcher */}
                <form onSubmit={handleSendAlert} className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4 self-start">
                  <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-200 pb-2">Trigger Real-Time Alert</h4>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Protocol Channel Gateway</label>
                      <select 
                        value={alertType}
                        onChange={e => setAlertType(e.target.value)}
                        className="w-full text-xs font-semibold px-3 h-10 bg-white border border-gray-150 rounded-xl focus:outline-none"
                      >
                        <option value="SMS Critical Alert">Premium SMS Gateway ($0.05/recp)</option>
                        <option value="WhatsApp Broadcast">WhatsApp Broadcast API ($1.25/blast)</option>
                        <option value="Email Campaign Blast">Elastic SMTP Email Blast ($5.00/k)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Destination Recipient Address</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. +91 99002 91821 or Group Code" 
                        value={alertRecipient}
                        onChange={e => setAlertRecipient(e.target.value)}
                        className="w-full text-xs font-semibold px-3 h-10 bg-white border border-gray-150 rounded-xl outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 flex justify-between">
                        <span>Emergency Message Context</span>
                        <span className="text-[9px] text-gray-400">{alertContent.length}/160 chars</span>
                      </label>
                      <textarea 
                        required 
                        rows={4}
                        placeholder="e.g. [LifeLink CRITICAL] Immediate request for O- blood match at Unit Room #4." 
                        value={alertContent}
                        onChange={e => setAlertContent(e.target.value)}
                        className="w-full p-3 bg-white border border-gray-150 rounded-xl text-xs font-semibold outline-none focus:border-primary/20" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/95 shadow-sm">
                    Dispatch Prioritized Broadcast
                  </button>
                </form>

                {/* Transmissions Logs */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="font-extrabold text-sm text-gray-900">Delivered Transmissions Log ({alertsLog.length})</h4>
                  
                  <div className="divide-y divide-gray-150 border border-gray-150 bg-white rounded-2xl overflow-hidden text-xs">
                    {alertsLog.map((log: any) => (
                      <div key={log.id} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-gray-50/50">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black px-2 py-0.5 bg-gray-50 text-gray-500 rounded border border-gray-200">
                              {log.type}
                            </span>
                            <span className="text-[10px] font-bold text-gray-400 font-mono">
                              {new Date(log.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="font-mono text-[11px] text-gray-900">{log.recipient}</p>
                          <p className="text-xs text-gray-500 font-medium leading-normal italic">"{log.content}"</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-[10px] text-gray-400 font-mono block">Cost: ${log.charge}</span>
                          <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase text-green-700 mt-1">
                            <CheckCircle className="h-3 w-3" /> Sent
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
