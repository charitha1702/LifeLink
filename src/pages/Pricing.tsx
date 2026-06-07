import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';
import { 
  Check, Shield, Info, Star, Building, Sparkles, Flame, Clock, Heart, Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Pricing() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Hospital plans strictly corresponding to the specified tiered model
  const hospitalPlans = [
    {
      id: 'basic',
      name: 'Hospital Basic Plan',
      desc: 'SaaS toolkit core for digitizing inventories and simple emergency coordination.',
      monthlyPrice: 4999,
      yearlyPrice: 3999, // ~20% discount
      icon: Building,
      badge: 'Clinics Standard',
      features: [
        'Blood Inventory Management',
        'Emergency Blood Request System',
        'Basic Donor Matching',
        'Hospital Dashboard Access',
        'Monthly Reports'
      ]
    },
    {
      id: 'professional',
      name: 'Hospital Professional Plan',
      desc: 'Advanced intelligence for busy healthcare departments and blood hubs.',
      monthlyPrice: 9999,
      yearlyPrice: 7999, // ~20% discount
      icon: Sparkles,
      badge: 'Core Hospital Sourced',
      popular: true,
      features: [
        'Everything in Basic Plan',
        'Rare Donor Registry Access',
        'Advanced Analytics',
        'Real-Time Notifications',
        'Priority Emergency Matching',
        'Inventory Forecasting'
      ]
    },
    {
      id: 'enterprise',
      name: 'Hospital Enterprise Plan',
      desc: 'Complete cloud orchestration database for multi-branch systems & corporate networks.',
      monthlyPrice: 24999,
      yearlyPrice: 19999, // ~20% discount
      icon: Flame,
      badge: 'Platform Unlimited',
      features: [
        'Everything in Professional Plan',
        'Multi-Branch Hospital Support',
        'Predictive Analytics Dashboard',
        'Dedicated Support',
        'Custom Integrations',
        'Detailed Performance Reports'
      ]
    }
  ];

  // Specific Indian Market Metrics
  const impactMetrics = [
    { label: 'Active Partner Hospitals', value: '142', desc: 'SaaS nodes deployed live' },
    { label: 'Emergency Requests Processed', value: '18,420', desc: 'Critical requests answered' },
    { label: 'Blood Units Managed', value: '45,900', desc: 'Bags securely tracked' },
    { label: 'Rare Donor Matches Completed', value: '1,840', desc: 'Saviour registries matched' },
    { label: 'Lives Supported', value: '1.25 Lakh+', desc: 'Through digital delivery speed' }
  ];

  const handleOpenCheckout = (plan: any) => {
    if (!user) {
      alert("Please log in with a Hospital account to select a subscription plan.");
      navigate('/login?role=hospital');
      return;
    }
    if (user.role !== 'hospital') {
      alert(`Premium subscription plans are exclusively designed for Hospital accounts. Your current profile role "${user.role.toUpperCase()}" does not require subscription fees.`);
      return;
    }
    setSelectedPlan(plan);
  };

  const handleConfirmSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setIsSubmitting(true);
    setSuccessMsg('');

    const price = billingPeriod === 'annual' ? selectedPlan.yearlyPrice * 12 : selectedPlan.monthlyPrice;

    try {
      const res = await fetch('/api/business/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: user?.id,
          planId: selectedPlan.id,
          billingPeriod,
          price
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          localStorage.setItem('lifelink_user', JSON.stringify(data.user));
        }
        setSuccessMsg(`Congratulations! You have successfully upgraded to ${selectedPlan.name}! Your institutional privileges are activated.`);
        setTimeout(() => {
          setSelectedPlan(null);
          setSuccessMsg('');
          navigate('/dashboard');
        }, 3000);
      } else {
        alert("Upgrade failed. Please check network context.");
      }
    } catch (err) {
      console.error(err);
      alert("Network exception occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* 🔴 Blood-Drop Artistic Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,#dc2626_0%,transparent_70%)]" />
      
      {/* 🩸 Tiny Decorative Red Accent Elements */}
      <div className="absolute top-12 left-12 opacity-10 blur-[1px]">
        <svg className="w-8 h-8 fill-red-600" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <div className="absolute bottom-24 right-16 opacity-10 blur-[2px]">
        <svg className="w-16 h-16 fill-red-600 animate-pulse" viewBox="0 0 24 24">
          <path d="M12 2.69C12 2.69 4 10 4 15a8 8 0 1 0 16 0c0-5-8-12.31-8-12.31z" />
        </svg>
      </div>

      {/* 🔮 Page Header & Presentation */}
      <div className="max-w-5xl mx-auto text-center mb-16 relative">
        <span className="px-3.5 py-1.5 bg-red-50 text-red-650 border border-red-100 text-[10px] font-black rounded-full uppercase tracking-widest inline-flex items-center gap-1.5 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-ping" />
          LifeLink Partnership Node
        </span>
        
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-6 tracking-tight leading-none uppercase">
          Hospital Partnership &<br />
          <span className="text-red-600 font-serif italic text-2xl sm:text-4xl font-normal block mt-2 lowercase">subscription model</span>
        </h1>
        
        <p className="mt-4 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto font-semibold">
          Empowering Hospitals with Smart Blood Management Solutions
        </p>

        {user && user.role !== 'hospital' && (
          <div className="max-w-2xl mx-auto mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-start gap-3 shadow-xs font-semibold text-left">
            <Shield className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold uppercase tracking-wider text-amber-800 text-[10px]">Hospital Premium Feature Only</p>
              <p className="mt-1 text-gray-700 font-medium leading-relaxed font-sans text-[11px]">
                These premium subscription plans are exclusively designed for integrated Hospital partners to unlock forecasting analytics, donor matching registries, and white-labeled communication. As a registered <span className="text-amber-800 font-black uppercase font-mono">{user.role}</span>, you operate entirely under the public, fee-free clinical synchronization network.
              </p>
            </div>
          </div>
        )}

        {user?.subscription && (
          <div className="max-w-md mx-auto mt-6 p-3 bg-red-50/50 rounded-xl border border-red-100 text-red-950 text-xs flex items-center justify-between gap-3 shadow-xs font-semibold">
            <div className="flex items-center gap-2">
              <Shield className="h-4.5 w-4.5 text-red-600 shrink-0" />
              <span>
                Active Subbed Tier: <span className="uppercase font-black text-red-600 font-mono">{user.subscription.planId}</span>
              </span>
            </div>
            <button 
              onClick={() => navigate('/business/subscription')}
              className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[9px] font-bold uppercase transition"
            >
              Manage
            </button>
          </div>
        )}
      </div>

      {/* 🏥 Primary Grid Block Info */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-100 pb-5 mb-10 gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">Hospital Strategic Licensing Plans</h2>
            <p className="text-xs text-gray-450 mt-0.5 font-medium">Select a core framework tailored directly for your clinical operations volume.</p>
          </div>

          {/* 🗓️ Billing Frequency switcher */}
          <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-xl border border-gray-150 shrink-0">
            <button 
              onClick={() => setBillingPeriod('monthly')}
              className={`px-3 py-1 text-xs font-extrabold rounded-lg transition-all ${billingPeriod === 'monthly' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingPeriod('annual')}
              className={`px-3 py-1 text-xs font-extrabold rounded-lg transition-all flex items-center gap-1 ${billingPeriod === 'annual' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
            >
              Annually (Save 20%)
            </button>
          </div>
        </div>

        {/* 💳 Digital Plans Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hospitalPlans.map((plan) => {
            const isPopular = plan.popular;
            const price = billingPeriod === 'annual' ? plan.yearlyPrice : plan.monthlyPrice;
            const PlanIcon = plan.icon;

            return (
              <div 
                key={plan.id}
                className={`bg-white rounded-2xl p-6 sm:p-8 border hover:shadow-lg transition-all flex flex-col justify-between relative ${
                  isPopular 
                    ? 'border-red-650 ring-2 ring-red-50 md:-translate-y-1' 
                    : 'border-gray-150'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                      isPopular 
                        ? 'bg-red-50 text-red-600 border-red-100' 
                        : 'bg-gray-50 text-gray-400 border-gray-200'
                    }`}>
                      {plan.badge}
                    </span>
                    {isPopular && (
                      <span className="flex items-center gap-0.5 text-[8px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                        <Star className="h-2.5 w-2.5 fill-current" /> Recommended
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-2 rounded-lg shrink-0 ${isPopular ? 'bg-red-50 text-red-650' : 'bg-gray-50 text-gray-500'}`}>
                      <PlanIcon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-extrabold text-gray-950">{plan.name}</h3>
                  </div>

                  <p className="text-xs text-gray-450 leading-relaxed mb-5 font-medium min-h-[36px]">
                    {plan.desc}
                  </p>

                  <div className="mb-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-mono font-black text-gray-950">₹{price.toLocaleString()}</span>
                      <span className="text-xs text-gray-400 font-bold">/ Month</span>
                    </div>
                    {billingPeriod === 'annual' && (
                      <p className="text-[9px] font-bold text-red-600 mt-0.5">
                        Billed annually (₹{(price * 12).toLocaleString()}/year)
                      </p>
                    )}
                  </div>

                  <hr className="border-gray-100 my-4" />

                  <h4 className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-3">Included Capabilities</h4>
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-650 font-semibold leading-tight">
                        <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => handleOpenCheckout(plan)}
                  className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all uppercase ${
                    isPopular 
                      ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/5' 
                      : 'bg-gray-950 hover:bg-gray-901 text-white'
                  }`}
                >
                  {user?.subscription?.planId === plan.id ? 'Active Plan' : 'Select Subscription Plan'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 📊 Section: Platform Impact Metrics */}
      <div className="max-w-7xl mx-auto mb-16 mt-20">
        <div className="border-l-4 border-red-600 pl-4 mb-10">
          <span className="text-[10px] uppercase font-black text-red-600 tracking-wider">Live Statistics Indicator</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 uppercase tracking-tight">Platform Impact Metrics</h2>
          <p className="text-xs text-gray-400 mt-0.5">Real-time aggregate results logged across coordinates of our coordinated safety cloud grid.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {impactMetrics.map((met, i) => (
            <div key={i} className="bg-gray-50/50 border border-gray-150 rounded-2xl p-5 text-center shadow-xs">
              <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">{met.label}</span>
              <span className="block text-xl sm:text-2xl font-mono font-black text-red-600 mt-1">{met.value}</span>
              <span className="block text-[9px] text-gray-400 mt-0.5 font-medium">{met.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Statement Section */}
      <div className="max-w-4xl mx-auto text-center mt-16 bg-gray-50/30 border border-gray-150 rounded-2xl p-6 sm:p-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[150px] pointer-events-none opacity-[0.02] bg-[radial-gradient(circle_at_center,#dc2626_0%,transparent_70%)]" />
        <p className="text-xs font-black text-red-600 uppercase tracking-widest">institutional mission standard</p>
        <p className="text-sm sm:text-base font-semibold text-gray-800 italic leading-relaxed mt-3 max-w-2xl mx-auto font-serif">
          "LifeLink operates on a hospital subscription model that enables healthcare institutions to efficiently manage blood inventories, emergency requests, donor coordination, and laboratory verification through a centralized digital platform."
        </p>
      </div>

      {/* 💳 Payment Checkout Dialog Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-950/40 backdrop-blur-sm" onClick={() => setSelectedPlan(null)} />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-gray-150 w-full max-w-lg p-6 sm:p-8 relative z-10 shadow-2xl overflow-hidden"
            >
              <div className="flex gap-4 items-center mb-6">
                <div className="p-3 bg-red-50 rounded-2xl text-red-650 shrink-0">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-gray-950">Institutional Authorization</h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">SaaS Checkout Sandbox (₹ INR)</p>
                </div>
              </div>

              {successMsg ? (
                <div className="py-8 text-center space-y-4">
                  <div className="h-14 w-14 bg-red-50 text-red-600 rounded-full border border-red-150 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
                  <p className="text-sm font-bold text-gray-900 max-w-sm mx-auto">{successMsg}</p>
                </div>
              ) : (
                <form onSubmit={handleConfirmSubscribe} className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-[9px] font-black text-gray-400 uppercase">Upgrade Submitting For</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{user?.name || 'Authorized Hospital Rep'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-gray-400 uppercase">Plan Total Due</p>
                      <p className="text-base font-mono font-black text-red-600 mt-0.5">
                        ₹{(billingPeriod === 'annual' ? selectedPlan.yearlyPrice * 12 : selectedPlan.monthlyPrice).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-405 uppercase mb-2">Selected Capability Service</label>
                      <input 
                        type="text" 
                        readOnly 
                        value={`${selectedPlan.name} (${billingPeriod === 'annual' ? 'Annual Billing' : 'Monthly Recurring'})`}
                        className="w-full text-xs font-bold text-gray-800 px-4 h-11 bg-gray-50 rounded-xl border border-gray-150 outline-none" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-500 uppercase mb-2">Medical License ID</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. MH-KA-8812" 
                          defaultValue={user?.license || ''}
                          className="w-full text-xs font-semibold text-gray-800 px-4 h-11 bg-white rounded-xl border border-gray-150 outline-none focus:border-red-400" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-500 uppercase mb-2">Finance Contact Email</label>
                        <input 
                          type="email" 
                          required 
                          defaultValue={user?.email || 'accounts@lifelink.org'}
                          className="w-full text-xs font-semibold text-gray-800 px-4 h-11 bg-white rounded-xl border border-gray-150 outline-none focus:border-red-400" 
                        />
                      </div>
                    </div>

                    <hr className="border-gray-100" />

                    <div className="bg-red-50/50 p-3 rounded-xl border border-red-100/50 flex gap-2.5 items-start">
                      <Info className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-red-950 leading-normal font-medium">
                        Sandbox simulation mode: Clicking authorize will instantly toggle your professional context, granting matching registries and automated dashboards.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      type="button" 
                      onClick={() => setSelectedPlan(null)} 
                      className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold text-gray-650 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="flex-[2] py-3 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/10 rounded-xl text-xs font-black transition-colors"
                    >
                      {isSubmitting ? 'Acquiring License Token...' : 'Authorize Sandbox Access'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
