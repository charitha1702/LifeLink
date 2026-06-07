import { Droplets, Mail, Lock, User, ShieldCheck, Hospital, Hash, Phone, MapPin, Calendar, Users, FlaskConical, CreditCard, ChevronRight, Check, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '@/src/context/AuthContext';
import { motion } from 'motion/react';

export default function Signup() {
  const [role, setRole] = useState<UserRole>(() => {
    const params = new URLSearchParams(window.location.search);
    const queryRole = params.get('role');
    if (queryRole && Object.values(UserRole).includes(queryRole as UserRole)) {
      return queryRole as UserRole;
    }
    return UserRole.DONOR;
  });

  const [step, setStep] = useState<'INFO' | 'HOSPITAL_TYPE' | 'PLAN_SELECTION' | 'PAYMENT' | 'COMPLETED'>('INFO');
  const [hospitalType, setHospitalType] = useState<'ENTIRE' | 'DOCTOR'>('ENTIRE');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    bloodGroup: '',
    dob: '',
    gender: 'Male',
    lastDonation: '',
    license: ''
  });

  // Custom hospital fields
  const [hospitalFields, setHospitalFields] = useState({
    totalBeds: '',
    emergencyAvailable: 'Yes',
    icuCapacity: '',
    doctorName: '',
    specialization: '',
    medRegNumber: '',
    affiliations: ''
  });

  // Custom subscription selection
  const [selectedPlan, setSelectedPlan] = useState<{ id: string; name: string; price: number }>({
    id: 'clinic',
    name: 'Clinic Plan',
    price: 4999
  });

  React.useEffect(() => {
    if (role === UserRole.HOSPITAL) {
      setSelectedPlan({ id: 'clinic', name: 'Clinic Plan', price: 4999 });
    } else {
      setSelectedPlan({ id: 'basic', name: 'Basic Plan', price: 4999 });
    }
  }, [role]);

  // Payment mock details
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '4242 4242 4242 4242',
    expiry: '12/28',
    cvv: '999',
    cardholderName: 'jas'
  });

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (role === UserRole.DONOR) {
      // Donors register immediately on step 1
      handleDonorRegistration();
    } else if (role === UserRole.HOSPITAL) {
      setStep('PLAN_SELECTION');
    } else if (role === UserRole.LABORATORY) {
      setStep('PLAN_SELECTION');
    }
  };

  const handleDonorRegistration = async () => {
    setIsSubmitting(true);
    try {
      await register({ ...formData, role });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHospitalTypeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('PLAN_SELECTION');
  };

  const handlePlanSubmit = () => {
    setStep('PAYMENT');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (paymentDetails.cardholderName.trim().toLowerCase() !== 'jas') {
      setError("Payment simulation declined. Please make sure to use Cardholder Name 'jas' to authorize your LifeLink subscription.");
      setIsSubmitting(false);
      return;
    }

    // Simulate successful payment delay
    setTimeout(async () => {
      try {
        const payload = {
          ...formData,
          role,
          hospitalType: role === UserRole.HOSPITAL ? hospitalType : undefined,
          ...hospitalFields,
          planId: selectedPlan.id,
          planPrice: selectedPlan.price
        };

        await register(payload);
        setStep('COMPLETED');
      } catch (err: any) {
        setError(err.message || "Credential registry failed. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Droplets className="h-12 w-12 text-primary" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Join LifeLink Network
        </h2>
        {step !== 'COMPLETED' && (
          <p className="mt-2 text-center text-sm text-gray-650">
            Already have an clinical channel?{' '}
            <Link to="/login" className="font-bold text-primary hover:text-red-500">
              Sign in here
            </Link>
          </p>
        )}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl"
      >
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-gray-100">
          
          {/* STEP INDICATORS */}
          {role !== UserRole.DONOR && step !== 'COMPLETED' && (
            <div className="mb-8 flex items-center justify-between text-xs text-gray-400 font-extrabold">
              <div className={`flex items-center gap-1 ${step === 'INFO' ? 'text-primary' : 'text-green-600'}`}>
                <span className="h-5 w-5 bg-current/10 text-current rounded-full flex items-center justify-center text-[10px]">1</span>
                <span>Profile info</span>
              </div>
              <ChevronRight className="h-4 w-4" />
              {role === UserRole.HOSPITAL && (
                <>
                  <div className={`flex items-center gap-1 ${step === 'HOSPITAL_TYPE' ? 'text-primary' : step !== 'INFO' ? 'text-green-600' : 'opacity-60'}`}>
                    <span className="h-5 w-5 bg-current/10 text-current rounded-full flex items-center justify-center text-[10px]">2</span>
                    <span>Account category</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
              <div className={`flex items-center gap-1 ${step === 'PLAN_SELECTION' ? 'text-primary' : (step === 'PAYMENT') ? 'text-green-600' : 'opacity-60'}`}>
                <span className="h-5 w-5 bg-current/10 text-current rounded-full flex items-center justify-center text-[10px]">{role === UserRole.HOSPITAL ? '3' : '2'}</span>
                <span>Tier Plan</span>
              </div>
              <ChevronRight className="h-4 w-4" />
              <div className={`flex items-center gap-1 ${step === 'PAYMENT' ? 'text-primary' : 'opacity-60'}`}>
                <span className="h-5 w-5 bg-current/10 text-current rounded-full flex items-center justify-center text-[10px]">{role === UserRole.HOSPITAL ? '4' : '3'}</span>
                <span>Payment</span>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-xl text-sm flex items-center gap-3 bg-red-50 border border-red-100 text-red-650">
              <ShieldCheck className="h-5 w-5 flex-shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: INITIAL INFORMATION */}
          {step === 'INFO' && (
            <div>
              <div className="mb-8">
                <label className="block text-xs font-black text-gray-450 uppercase mb-3 text-center tracking-widest">Register account as</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole(UserRole.DONOR)}
                    className={`py-3 px-2 rounded-xl border-2 flex flex-col items-center justify-center gap-1.5 font-bold text-xs transition-all ${role === UserRole.DONOR ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-400 hover:bg-gray-50'}`}
                  >
                    <Users className="h-4.5 w-4.5" />
                    Donor
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole(UserRole.HOSPITAL)}
                    className={`py-3 px-2 rounded-xl border-2 flex flex-col items-center justify-center gap-1.5 font-bold text-xs transition-all ${role === UserRole.HOSPITAL ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-400 hover:bg-gray-50'}`}
                  >
                    <Hospital className="h-4.5 w-4.5" />
                    Hospital
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole(UserRole.LABORATORY)}
                    className={`py-3 px-2 rounded-xl border-2 flex flex-col items-center justify-center gap-1.5 font-bold text-xs transition-all ${role === UserRole.LABORATORY ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-400 hover:bg-gray-50'}`}
                  >
                    <FlaskConical className="h-4.5 w-4.5" />
                    Laboratory
                  </button>
                </div>
              </div>

              <form className="space-y-6" onSubmit={handleInfoSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">{role === UserRole.HOSPITAL ? 'Hospital Facility Name' : role === UserRole.LABORATORY ? 'Laboratory Entity Name' : 'Full Name'}</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input required name="name" type="text" className="input-field pl-10" placeholder={role === UserRole.DONOR ? "Ananya Rao" : "St. John Clinical Center"} value={formData.name} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input required name="email" type="email" className="input-field pl-10" placeholder="e.g. jss@hos.com" value={formData.email} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input required name="password" type="password" className="input-field pl-10" value={formData.password} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Contact Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input required name="phone" type="tel" className="input-field pl-10" placeholder="+91 99999 88888" value={formData.phone} onChange={handleChange} />
                    </div>
                  </div>

                  {role === UserRole.HOSPITAL || role === UserRole.LABORATORY ? (
                    <div className="space-y-1 md:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase">{role === UserRole.HOSPITAL ? 'Licensed Clinical Registry Code' : 'NABL Accreditation Code'}</label>
                      <div className="relative">
                        <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input required name="license" type="text" className="input-field pl-10" placeholder="e.g. LIC-4412-GEN" value={formData.license} onChange={handleChange} />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-500 uppercase">Blood Group</label>
                        <div className="relative">
                          <Droplets className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <select required name="bloodGroup" className="input-field pl-10 bg-gray-50" value={formData.bloodGroup} onChange={handleChange}>
                            <option value="">Select Group</option>
                            {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(g => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-500 uppercase">Date of Birth</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input required name="dob" type="date" className="input-field pl-10" value={formData.dob} onChange={handleChange} />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-1 md:col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Address / Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input required name="address" type="text" className="input-field pl-10" placeholder="47 MG Road, Bengaluru" value={formData.address} onChange={handleChange} />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button disabled={isSubmitting} type="submit" className="w-full btn-primary py-4 rounded-xl text-md flex items-center justify-center gap-2">
                    {isSubmitting ? <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : role === UserRole.DONOR ? 'Register Now' : 'Continue to Category Details'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 2: HOSPITAL ACCOUNT TYPE SELECTION */}
          {step === 'HOSPITAL_TYPE' && (
            <div>
              <h3 className="text-xl font-bold text-gray-950 mb-2">Hospital Level Selection</h3>
              <p className="text-xs text-gray-400 mb-6 font-medium">Please select the type of clinical account representation you require.</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setHospitalType('ENTIRE')}
                  className={`p-5 rounded-2xl border-2 flex flex-col items-start gap-2 text-left transition-all ${hospitalType === 'ENTIRE' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-500 hover:bg-gray-50'}`}
                >
                  <Hospital className="h-6 w-6" />
                  <div>
                    <h4 className="font-extrabold text-sm">Entire Hospital Facility</h4>
                    <p className="text-[10px] opacity-80 mt-1">Represent bed capacity, emergency blood reserve grids and general clinical management.</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setHospitalType('DOCTOR')}
                  className={`p-5 rounded-2xl border-2 flex flex-col items-start gap-2 text-left transition-all ${hospitalType === 'DOCTOR' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-500 hover:bg-gray-50'}`}
                >
                  <User className="h-6 w-6" />
                  <div>
                    <h4 className="font-extrabold text-sm">Individual Doctor / Physician</h4>
                    <p className="text-[10px] opacity-80 mt-1">Single medical practitioner requesting personal matching controls for clinical cases.</p>
                  </div>
                </button>
              </div>

              <form onSubmit={handleHospitalTypeSubmit} className="space-y-6">
                {hospitalType === 'ENTIRE' ? (
                  <div className="space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">Total Clinical Beds Available</label>
                      <input 
                        required 
                        type="number" 
                        placeholder="e.g. 250" 
                        value={hospitalFields.totalBeds} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, totalBeds: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">Emergency Level Facilities available?</label>
                      <select 
                        required 
                        value={hospitalFields.emergencyAvailable} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, emergencyAvailable: e.target.value})} 
                        className="input-field bg-white"
                      >
                        <option value="Yes">Yes, 24/7 Trauma Core Available</option>
                        <option value="No">No, Standard Care Only</option>
                      </select>
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase">ICU Capacity / Bed Units</label>
                      <input 
                        required 
                        type="number" 
                        placeholder="e.g. 45" 
                        value={hospitalFields.icuCapacity} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, icuCapacity: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">Doctor Practitioner Name</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Dr. Bhavana Shetty" 
                        value={hospitalFields.doctorName} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, doctorName: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">Medical Specialization</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Hematologist / Cardiac Care" 
                        value={hospitalFields.specialization} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, specialization: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">National Medical Council Registry Number</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="MNC-8841-A" 
                        value={hospitalFields.medRegNumber} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, medRegNumber: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-500 uppercase">Affiliated Clinical Infrastructure</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Manipal Hospital / JSS" 
                        value={hospitalFields.affiliations} 
                        onChange={(e)=>setHospitalFields({...hospitalFields, affiliations: e.target.value})} 
                        className="input-field bg-white" 
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <button type="button" onClick={()=>setStep('INFO')} className="py-3.5 border border-gray-200 text-gray-500 rounded-xl font-bold text-sm bg-white hover:bg-gray-50">
                    Back Profile info
                  </button>
                  <button type="submit" className="py-3.5 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition">
                    Continue to Membership Plan
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 3: MEMBERSHIP SUBSCRIPTION PLAN */}
          {step === 'PLAN_SELECTION' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  {role === UserRole.HOSPITAL ? "Choose Your LifeLink Hospital Membership" : "Select Central Cloud Plan"}
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-medium">
                  {role === UserRole.HOSPITAL 
                    ? "Empowering hospitals with intelligent blood management, emergency response, and healthcare coordination." 
                    : "Clear blood matching controls and inventory tracking levels require active service plans."}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {(role === UserRole.HOSPITAL ? [
                  {
                    id: 'clinic',
                    name: 'Clinic Plan',
                    price: 4999,
                    desc: 'Designed for clinics, nursing homes, and small healthcare centers.',
                    features: [
                      'Blood Inventory Dashboard',
                      'Emergency Blood Requests',
                      'Donor Search by Blood Group',
                      'Laboratory Report Access',
                      'Email Notifications',
                      'Basic Analytics',
                      'Hospital Dashboard Access'
                    ]
                  },
                  {
                    id: 'hospital',
                    name: 'Hospital Plan',
                    price: 9999,
                    badge: 'Most Popular',
                    desc: 'Designed for general hospitals and multi-specialty hospitals.',
                    features: [
                      'Everything in Clinic Plan',
                      'Rare Donor Registry Access',
                      'Real-Time Notifications',
                      'Priority Emergency Matching',
                      'Advanced Analytics Dashboard',
                      'Donor Availability Tracking',
                      'Blood Usage Reports',
                      'Enhanced Inventory Monitoring'
                    ]
                  },
                  {
                    id: 'network',
                    name: 'Network Plan',
                    price: 24999,
                    desc: 'Designed for hospital chains and multi-branch healthcare networks.',
                    features: [
                      'Everything in Hospital Plan',
                      'Multi-Branch Management',
                      'Predictive Blood Demand Forecasting',
                      'Centralized Inventory Monitoring',
                      'Executive Analytics Dashboard',
                      'Dedicated Priority Support',
                      'Network-Wide Reporting',
                      'Custom Integrations'
                    ]
                  }
                ] : [
                  {
                    id: 'basic',
                    name: 'Basic Plan',
                    price: 4999,
                    desc: 'Perfect for small local diagnostic clinics and doctors.',
                    features: ['Primary database registry', 'Verified status check', 'Standard dashboard widgets', 'Cold-chain audits']
                  },
                  {
                    id: 'professional',
                    name: 'Professional Plan',
                    price: 9999,
                    desc: 'Ideal for medium hospitals with active matching protocols.',
                    features: ['Emergency request broadcasts', 'Donor matching filters', 'Online lab report creation tools', 'Email & SMS alerts', '24/7 dedicated support desk']
                  },
                  {
                    id: 'enterprise',
                    name: 'Enterprise Plan',
                    price: 24999,
                    desc: 'For multi-branch medical structures and major emergency grids.',
                    features: ['Complete custom UI modules', 'Advanced D3 visualizers', 'Unlimited clinical bed audits', 'Automated hospital transfer actions', 'Live API integrations']
                  }
                ]).map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan({ id: plan.id, name: plan.name, price: plan.price })}
                    className={`block w-full text-left p-5 rounded-2xl border-2 transition-all relative ${selectedPlan.id === plan.id ? 'border-primary bg-primary/5 ring-4 ring-red-50' : 'border-gray-100 bg-white hover:bg-neutral-50'}`}
                  >
                    {plan.badge && (
                      <span className="absolute top-3 right-3 bg-red-500 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wide">
                        {plan.badge}
                      </span>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-sm">{plan.name}</h4>
                        <p className="text-[10px] text-gray-400 mt-1 max-w-[85%]">{plan.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xl font-black text-gray-950">₹{plan.price.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-gray-400 block font-bold">/ month</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-100">
                      {plan.features.map(f => (
                        <span key={f} className="text-[9px] bg-gray-50 text-gray-600 px-2 py-0.5 rounded font-bold uppercase tracking-wide flex items-center gap-1 border border-gray-100">
                          <Check className="h-2.5 w-2.5 text-green-600" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setStep('INFO')} className="py-3.5 border border-gray-200 text-gray-500 rounded-xl font-bold text-sm bg-white hover:bg-gray-50">
                  Back
                </button>
                <button type="button" onClick={handlePlanSubmit} className="py-3.5 bg-red-650 hover:bg-red-700 text-white rounded-xl font-bold text-sm transition">
                  Proceed to Payment Selection
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: MOCK CHECKOUT PAYMENT */}
          {step === 'PAYMENT' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Simulate Plan Payment
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-medium">To complete clinical network verification, authorize a credit simulation.</p>
              </div>

              {/* Pay Bill Summary */}
              <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl mb-6">
                <div className="flex justify-between font-bold text-sm text-gray-700">
                  <span>Selected Membership Tier:</span>
                  <span className="text-gray-900 font-extrabold">{selectedPlan.name}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-primary mt-2 pt-2 border-t border-dashed border-gray-200">
                  <span>Amount to Authorize:</span>
                  <span>₹{selectedPlan.price.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Cardholder Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Clinical Director Account"
                    className="input-field" 
                    value={paymentDetails.cardholderName} 
                    onChange={(e)=>setPaymentDetails({...paymentDetails, cardholderName: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Credit Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input 
                      required 
                      type="text" 
                      placeholder="4242 4242 4242 4242"
                      className="input-field pl-10" 
                      value={paymentDetails.cardNumber} 
                      onChange={(e)=>setPaymentDetails({...paymentDetails, cardNumber: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">Expiry Metric Date</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="MM/YY"
                      className="input-field" 
                      value={paymentDetails.expiry} 
                      onChange={(e)=>setPaymentDetails({...paymentDetails, expiry: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase">CVV / Security Code</label>
                    <input 
                      required 
                      type="password" 
                      placeholder="999"
                      maxLength={4}
                      className="input-field" 
                      value={paymentDetails.cvv} 
                      onChange={(e)=>setPaymentDetails({...paymentDetails, cvv: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-green-50 border border-green-100 rounded-xl text-green-700 text-xs flex gap-2 font-medium">
                  <Check className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                  <p>LifeLink uses secure simulated tokens. No actual fiat assets will be drawn from your account parameters.</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button type="button" onClick={() => setStep('PLAN_SELECTION')} className="py-3.5 border border-gray-200 text-gray-500 rounded-xl font-bold text-sm bg-white hover:bg-gray-50">
                    Back Plan Tiers
                  </button>
                  <button type="submit" disabled={isSubmitting} className="py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-sm transition flex justify-center items-center">
                    {isSubmitting ? <span className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : `Simulate Pay ₹${selectedPlan.price.toLocaleString('en-IN')}`}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 5: COMPLETED REGISTRATION & AWAITING APPROVAL SCREEN */}
          {step === 'COMPLETED' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-2xl font-black text-gray-950 mb-2">Simulated Payment Successful!</h3>
              <p className="text-red-650 font-bold text-xs uppercase bg-red-50 py-1.5 px-3 rounded-full tracking-wider inline-block mb-6">
                Status: Pending Admin approval
              </p>

              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-left mb-6 max-w-lg mx-auto">
                <p className="text-xs font-bold text-gray-500 mb-1">REFERENCE ACCOUNT EMAIL</p>
                <p className="text-sm font-extrabold text-gray-900 mb-4">{formData.email}</p>
                
                <h4 className="font-extrabold text-sm text-gray-800 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-blue-500" />
                  Verification Guidelines & Approval Rules
                </h4>
                <ul className="text-xs text-gray-500 space-y-1 leading-normal list-disc pl-5 mt-2 font-medium">
                  <li>Your organization credentials must be verified and authorized by: <span className="font-bold text-gray-700">charitha.padamati@gmail.com</span>.</li>
                  <li>Before admin authorization is complete, attempts to log in will be blocked with safety warning blocks.</li>
                  <li>Once approved, you will have immediate portal controls matching clinical tiers.</li>
                </ul>
              </div>

              <Link to="/login" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm">
                Return to Login Desk
              </Link>
            </motion.div>
          )}

        </div>
      </motion.div>
    </div>
  );
}
