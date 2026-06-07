import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';
import { 
  Building, CheckCircle, ArrowLeft, Shield, Sparkles, AlertTriangle, 
  HelpCircle, Calendar, CreditCard, ChevronRight, Lock, Laptop, FileDown 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function SubscriptionManagement() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [activePlan, setActivePlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // White label customization elements
  const [customName, setCustomName] = useState('');
  const [customColor, setCustomColor] = useState('#dc2626');
  const [customDomain, setCustomDomain] = useState('');

  useEffect(() => {
    if (user) {
      fetchSubscription();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchSubscription = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/users/${user?.id}`);
      if (res.ok) {
        const freshUser = await res.json();
        setActivePlan(freshUser.subscription);
        if (freshUser.subscription) {
          // fetch white-label
          const wlRes = await fetch('/api/business/white-label').then(r => r.json());
          if (wlRes) {
            setCustomName(wlRes.customName);
            setCustomColor(wlRes.customPrimaryColor);
            setCustomDomain(wlRes.dedicatedDeploymentDomain);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/business/white-label/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customName,
          customPrimaryColor: customColor,
          dedicatedDeploymentDomain: customDomain,
          isWhiteLabelEnabled: true
        })
      });
      if (res.ok) {
        alert("Institutional White-Label branding saved! All dedicated sub-pages updated.");
      }
    } catch (er) {
      console.error(er);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="h-8 w-8 border-4 border-primary border-t-transparent id-load rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Compiling Active Contract Index...</p>
        </div>
      </div>
    );
  }

  // Define plan variables based on user.subscription.planId
  const getPlanDetails = () => {
    if (!activePlan) return null;
    switch (activePlan.planId) {
      case 'enterprise':
        return {
          title: 'Hospital Enterprise Plan',
          limitInventory: 'Multi-Branch Analytics & Predictive Engine',
          limitForecast: 'Priority Custom ML Forecasting Dashboard',
          limitAlerts: 'SLA priority carrier alerts & API integration',
          cost: activePlan.price,
          hasWhiteLabel: true
        };
      case 'professional':
      case 'pro':
        return {
          title: 'Hospital Professional Plan',
          limitInventory: 'Unlimited Sourced Units Tracked',
          limitForecast: 'Advanced Seasonal Demand Analytics',
          limitAlerts: 'Priority Matching Registry & SMS Credits',
          cost: activePlan.price,
          hasWhiteLabel: false
        };
      case 'basic':
      case 'starter':
        return {
          title: 'Hospital Basic Plan',
          limitInventory: 'Standard Blood Inventory Management',
          limitForecast: 'None (Requires Analytical Upgrade)',
          limitAlerts: 'Email matching notifications only',
          cost: activePlan.price,
          hasWhiteLabel: false
        };
      case 'lab-standard':
        return {
          title: 'Standard Digital Lab plan',
          limitInventory: '1,000 verified blood bags / mo',
          limitForecast: 'Diagnostics Verification workflow',
          limitAlerts: 'Automatic hospital logs synch',
          cost: activePlan.price,
          hasWhiteLabel: false
        };
      default:
        return {
          title: 'Standard Access Free Tier',
          limitInventory: '10 Inventory Track limit',
          limitForecast: 'None (Free Tier)',
          limitAlerts: 'Email notifications only',
          cost: 0,
          hasWhiteLabel: false
        };
    }
  };

  const planMeta = getPlanDetails();

  return (
    <div className="bg-gray-50/50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      {/* 🧭 Back to Portal Navigation */}
      <div className="max-w-4xl mx-auto mb-10">
        <button 
          onClick={() => navigate('/dashboard')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-gray-905 transition-colors uppercase mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>

        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight leading-none">
          Medical SaaS <span className="text-primary italic font-serif">Subscription Desk</span>
        </h1>
        <p className="text-xs text-gray-500 font-medium mt-1">
          Review, configure, and scale your active LifeLink hospital coordination licenses.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Column: Plan Properties & Upcoming Invoices */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
            <span className="px-2.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-150 text-[9px] font-black rounded-full uppercase tracking-widest inline-flex items-center gap-1">
              <Shield className="h-3 w-3 text-rose-500" /> ACTIVE LICENSE
            </span>

            {activePlan ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-950 font-sans tracking-tight">{planMeta?.title}</h3>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase mt-0.5">Billing Periodicity: {activePlan.billingPeriod}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 divide-y divide-gray-200 text-xs text-gray-700">
                  <div className="py-2.5 flex justify-between">
                    <span>Active Inventory Tracker limit</span>
                    <strong className="text-gray-900 font-bold">{planMeta?.limitInventory}</strong>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span>AI Forecast Modules</span>
                    <strong className="text-gray-905 font-bold">{planMeta?.limitForecast}</strong>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span>Critical Alert Channels</span>
                    <strong className="text-gray-900 font-bold">{planMeta?.limitAlerts}</strong>
                  </div>
                </div>

                <div className="text-gray-450 text-[10px] flex items-center justify-between font-bold pt-2 border-t border-gray-100">
                  <span>Renews on: {activePlan.endDate}</span>
                  <span className="text-primary font-mono font-black text-xs">₹{planMeta?.cost.toLocaleString()} / Period</span>
                </div>
              </div>
            ) : (
              <div className="py-4 text-center space-y-3">
                <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">No Active SaaS subscription found</h4>
                  <p className="text-xs text-gray-400 font-medium max-w-xs mx-auto">Subscribe to a Premium Hospital Plan to unlock matching directory and predictive metrics forecasting.</p>
                </div>
                <Link to="/pricing" className="btn-primary inline-block text-xs font-bold py-2 px-6 rounded-lg uppercase">
                  Select Pricing Plan
                </Link>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
            <h4 className="font-extrabold text-gray-900 text-sm">SaaS Billing History</h4>
            <div className="divide-y divide-gray-100 text-xs">
              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900">May 2026 Invoice</p>
                  <p className="text-[10px] text-gray-400 font-semibold">{activePlan ? `Period ends ${activePlan.endDate}` : 'N/A'}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-150 rounded text-[9px] uppercase font-bold">Settled Done</span>
                  <button onClick={() => alert("Invoice PDF download initiated.")} className="p-1 bg-gray-50 rounded hover:bg-gray-100 text-gray-500" title="Download">
                    <FileDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Portal Enterprise Configuration (White-label) */}
        <div className="space-y-6">
          {planMeta?.hasWhiteLabel || user?.role === 'admin' ? (
            <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
              <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-750 border border-indigo-150 text-[9px] font-black rounded-full uppercase tracking-widest inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 inline" /> White-Label Settings
              </span>
              <h4 className="font-bold text-gray-950 text-sm">Deploy Hospital Direct Brand</h4>
              <p className="text-xs text-gray-500 leading-normal font-medium">Mount custom hospital branding and deploy LifeLink to your dedicated healthcare domain URL.</p>

              <form onSubmit={handleUpdateBranding} className="space-y-3 pt-2">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Custom Portal Title Name</label>
                  <input 
                    type="text" 
                    value={customName}
                    onChange={e => setCustomName(e.target.value)}
                    className="w-full text-xs font-semibold px-3 h-10 bg-gray-50 border border-gray-150 rounded-lg outline-none focus:bg-white" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Hospital Brand Primary Color</label>
                  <input 
                    type="color" 
                    value={customColor}
                    onChange={e => setCustomColor(e.target.value)}
                    className="h-9 w-full bg-white border border-gray-150 rounded-lg p-1 cursor-pointer" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Dedicated Domain Routing URL</label>
                  <input 
                    type="text" 
                    value={customDomain}
                    onChange={e => setCustomDomain(e.target.value)}
                    className="w-full text-xs font-mono font-bold px-3 h-10 bg-gray-50 border border-gray-150 rounded-lg outline-none focus:bg-white" 
                  />
                </div>

                <button type="submit" className="w-full py-3 bg-gray-950 text-white text-xs font-bold rounded-xl hover:bg-gray-850">
                  Apply Local Customizations
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4 text-center py-10 relative overflow-hidden">
              <div className="absolute top-3 right-3 text-indigo-500">
                <Lock className="h-5 w-5" />
              </div>
              <div className="p-3 bg-indigo-50 text-indigo-650 rounded-2xl w-12 h-12 flex items-center justify-center mx-auto text-lg">
                <Laptop className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-950 text-sm">White-Label Branding is Locked</h4>
                <p className="text-xs text-gray-500 leading-normal max-w-xs mx-auto mt-1 font-medium">
                  Custom subdomain deployments and brand primary styling configurations are exclusive features of the <strong>LifeLink Enterprise Plan</strong>.
                </p>
              </div>
              <Link to="/pricing" className="btn-primary inline-flex items-center gap-1 text-xs font-extrabold py-2.5 px-6 rounded-xl uppercase">
                Upgrade to Enterprise SaaS
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
