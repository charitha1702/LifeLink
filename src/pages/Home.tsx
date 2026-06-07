import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, Shield, Sparkles, Heart, Activity, ArrowRight, Check,
  Send, Phone, Mail, MapPin, Users, Hospital, FlaskConical, Database,
  TrendingUp, DollarSign, Award, Bell, CheckCircle, AlertCircle,
  ExternalLink, Lock, Calendar, Clock, HeartHandshake
} from 'lucide-react';

export default function Home() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Interactive Live Emergency Filter
  const [selectedBloodFilter, setSelectedBloodFilter] = useState('ALL');
  
  // Interactive Region Hub Selector
  const [activeRegionHub, setActiveRegionHub] = useState('National');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  // Role Access Portals (Option 3: My Favorite)
  const rolePortals = [
    {
      role: 'donor',
      title: 'Donor Portal',
      description: 'Voluntarily register, explore localized blood donation camps, track dynamic rewards and safe blood journeys.',
      icon: Users,
      color: 'text-rose-600 bg-rose-50 border-rose-100 hover:border-rose-200',
      tag: '🔴 Safe Volunteer Node',
      link: '/login?role=donor'
    },
    {
      role: 'hospital',
      title: 'Hospital Portal',
      description: 'Institute resource matching requests, search inventory databases, and deploy critical emergency broadcasts.',
      icon: Hospital,
      color: 'text-red-600 bg-red-50 border-red-100 hover:border-red-200',
      tag: '🏥 Clinical Ingress',
      link: '/login?role=hospital'
    },
    {
      role: 'laboratory',
      title: 'Laboratory Portal',
      description: 'Log standard sample clearances, record barcoded bags, and audit testing certificates.',
      icon: FlaskConical,
      color: 'text-amber-600 bg-amber-50 border-amber-100 hover:border-amber-200',
      tag: '🧪 Certified Assay Node',
      link: '/login?role=laboratory'
    },
    {
      role: 'admin',
      title: 'Admin Portal',
      description: 'Supervise registered hospitals, approve credentials, view statewide telemetry, and monitor revenue accounts.',
      icon: Database,
      color: 'text-gray-900 bg-gray-50 border-gray-150 hover:border-gray-300',
      tag: '👨‍💼 Root Governance',
      link: '/login?role=admin'
    }
  ];

  // Core Blood Network Features
  const coreFeatures = [
    {
      title: 'Smart Blood Inventory Sync',
      description: 'Durable logging structures for clinical institutions, providing digitised tracking bags of blood categories (A+, B-, O+, etc.).',
      icon: Activity,
      tag: 'Ecosystem Telemetry'
    },
    {
      title: 'Smart Broadcast Integration',
      description: 'Empowering quick communication broadcasts (SMS & WhatsApp notifications) to certified regional savior registries.',
      icon: Droplets,
      tag: 'Critical Deliveries'
    },
    {
      title: 'Rare Donor Registry Logs',
      description: 'Central matching database for rare blood group designations, safely matching hospitals and certified saviour registries.',
      icon: Sparkles,
      tag: 'Ecosystem Matching'
    },
    {
      title: 'Audit-Trail Compliance',
      description: 'ISO-grade clearance and certified licenses keeping coordination standards fully secure, transparent, and compliant.',
      icon: Shield,
      tag: 'SLA Quality Standards'
    }
  ];

  // Live Emergency Broadcast Incidents
  const emergencyIncidents = [
    {
      id: 'EM-942',
      hospital: 'St. John National Cardiology Care',
      location: 'Bengaluru, KA',
      bloodGroup: 'O-',
      unitsRequired: 4,
      status: 'BROADCASTING',
      elapsed: '4 mins ago',
      criticality: 'CRITICAL'
    },
    {
      id: 'EM-938',
      hospital: 'Apollo Multi-Specialty Unit 3',
      location: 'Chennai, TN',
      bloodGroup: 'AB-',
      unitsRequired: 2,
      status: 'IN-TRANSIT',
      elapsed: '18 mins ago',
      criticality: 'HIGH'
    },
    {
      id: 'EM-931',
      hospital: 'City Oncology Foundation',
      location: 'Mumbai, MH',
      bloodGroup: 'A+',
      unitsRequired: 6,
      status: 'MATCHED',
      elapsed: '1 hour ago',
      criticality: 'STABLE'
    },
    {
      id: 'EM-927',
      hospital: 'Metro Trauma and Surgical Centre',
      location: 'Hyderabad, TS',
      bloodGroup: 'B+',
      unitsRequired: 5,
      status: 'TRANSFUSING',
      elapsed: '2 hours ago',
      criticality: 'STABLE'
    },
    {
      id: 'EM-924',
      hospital: 'Vellore General Clinical Labs',
      location: 'Vellore, TN',
      bloodGroup: 'O-',
      unitsRequired: 3,
      status: 'BROADCASTING',
      elapsed: '22 mins ago',
      criticality: 'CRITICAL'
    }
  ];

  // Filtered Emergency Incidents
  const filteredIncidents = selectedBloodFilter === 'ALL'
    ? emergencyIncidents
    : emergencyIncidents.filter(inc => inc.bloodGroup === selectedBloodFilter);

  // Dynamic Statistics based on active Region Hub
  const regionalMetrics: Record<string, { hospitals: string, matches: string, lives: string, integrity: string, rmr: string }> = {
    National: {
      hospitals: '142+',
      matches: '18,400+',
      lives: '1.25 Lakh',
      integrity: '99.8%',
      rmr: '₹8,50,000'
    },
    SouthNode: {
      hospitals: '64',
      matches: '9,120',
      lives: '58,000',
      integrity: '99.9%',
      rmr: '₹4,10,000'
    },
    WestNode: {
      hospitals: '47',
      matches: '5,800',
      lives: '44,000',
      integrity: '99.7%',
      rmr: '₹2,90,000'
    },
    NorthNode: {
      hospitals: '31',
      matches: '3,480',
      lives: '23,000',
      integrity: '99.6%',
      rmr: '₹1,50,000'
    }
  };

  const currentStats = regionalMetrics[activeRegionHub] || regionalMetrics.National;

  return (
    <div className="bg-white min-h-screen relative overflow-hidden">
      
      {/* 🔴 Section 1: Hero Section */}
      <section 
        id="home" 
        className="relative pt-20 pb-16 md:pt-24 md:pb-24 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.06)_0%,transparent_50%)]"
      >
        {/* Modern grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-primary border border-red-100 text-[10px] font-black uppercase tracking-widest rounded-full mb-8 shadow-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            Every Drop Connects Hope
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black tracking-tight leading-strict uppercase mb-6"
          >
            DONATE BLOOD.<br />
            SAVE LIVES.<br />
            CONNECT HOPE.
          </motion.h1>


          {/* Core Login & Registration actions as explicitly requested */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
          >
            <Link 
              to="/signup" 
              className="w-full sm:w-auto bg-primary hover:bg-red-600 text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-red-500/15 text-center"
            >
              Register
            </Link>
            <Link 
              to="/login" 
              className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary/5 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all text-center"
            >
              Login
            </Link>
          </motion.div>

          {/* 🔴 Clickable Role Portals Section (Option 3 Placement) */}
          <div className="mt-20">
            <div className="flex items-center justify-center gap-2 mb-6 text-xs text-gray-400 font-bold uppercase tracking-widest leading-none">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>Institutional Entry Corridors</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto text-left">
              {rolePortals.map((portal, idx) => {
                const IconComponent = portal.icon;
                return (
                  <Link 
                    key={portal.role}
                    to={portal.link}
                    className={`group bg-white p-6 rounded-2xl border-2 border-gray-100 transition-all hover:scale-102 hover:shadow-md flex flex-col justify-between min-h-[220px]`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl ${portal.color.split(' ').slice(0, 2).join(' ')}`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 font-mono">
                          {portal.tag}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-gray-950 group-hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-tight">
                        {portal.title}
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </h3>
                      <p className="text-[11px] text-gray-500 mt-2 font-medium leading-normal line-clamp-3">
                        {portal.description}
                      </p>
                    </div>
                    
                    <div className="text-[10px] font-bold text-primary flex items-center gap-1 pt-4 border-t border-gray-50 uppercase tracking-widest mt-4">
                      <span>Access Node</span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 📞 Section 2: Blood Network Hub (id: blood-network) */}
      <section 
        id="blood-network" 
        className="py-24 bg-gray-50/70 border-y border-gray-100 relative"
      >
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[300px] h-[300px] pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,#dc2626_0%,transparent_70%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="px-3 py-1 bg-red-100 text-primary border border-red-200 text-[9px] font-black uppercase tracking-widest rounded-full inline-block">
                Ecosystem Architecture
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-gray-950 uppercase tracking-tight leading-none">
                Transforming Blood Logistics Grid Structures
              </h2>
              <p className="text-xs text-gray-450 uppercase font-black tracking-widest font-mono">
                Centralised Cloud Grid Network
              </p>
              
              <div className="p-5 bg-white border border-gray-150 rounded-2xl">
                <div className="flex gap-2.5 items-center mb-1 text-emerald-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-[10px] uppercase font-black tracking-widest font-mono">Active Nodes Certified</span>
                </div>
                <p className="text-xs text-gray-600 font-semibold leading-relaxed">
                  All integrated hospital labs undergo live license checksum validations automatically, ensuring matching requests route to accredited channels only.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {coreFeatures.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <div 
                      key={i}
                      className="bg-white border border-gray-150 p-6 rounded-2xl hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="p-2.5 bg-red-50 text-primary rounded-xl">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-[8px] font-black uppercase bg-gray-50 border border-gray-150 text-gray-450 px-2.5 py-0.5 rounded-full font-mono">
                            {feat.tag}
                          </span>
                        </div>
                        <h3 className="text-xs font-black text-gray-950 uppercase tracking-tight">{feat.title}</h3>
                        <p className="text-[11px] text-gray-500 leading-normal font-semibold">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🚨 Section 3: Live Emergency Requests incident room (id: emergency-requests) */}
      <section 
        id="emergency-requests" 
        className="py-24 bg-white relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 bg-rose-50 text-rose-600 border border-rose-100 text-[9px] font-black uppercase tracking-widest rounded-full inline-block">
              Radio Telemetry Broadcast
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-950 uppercase tracking-tight mt-3">
              Emergency Request Co-ordination
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-500 font-semibold max-w-xl mx-auto">
              Real-time regional broadcasts matching critical requests instantly to volunteering blood donors across mapped territory coordinates.
            </p>
          </div>

          {/* Interactive Blood Filter buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">Filter Blood:</span>
            {['ALL', 'O-', 'AB-', 'A+', 'B+'].map(bg => (
              <button
                key={bg}
                onClick={() => setSelectedBloodFilter(bg)}
                className={`px-4 py-1.5 text-xs font-black rounded-lg border-2 transition-all ${
                  selectedBloodFilter === bg
                    ? 'border-primary bg-primary text-white shadow-xs'
                    : 'border-gray-150 text-gray-500 hover:bg-gray-50'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>

          {/* Incident Broadcast List */}
          <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-100 max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase text-gray-700 tracking-wider">Live Activity Stream</span>
              </div>
              <span className="text-[10px] font-mono text-gray-400 font-bold">Showing {filteredIncidents.length} matching cases</span>
            </div>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredIncidents.map((inc) => (
                  <motion.div
                    key={inc.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white p-4 rounded-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:border-red-200 hover:shadow-xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="font-mono text-[10px] font-black px-2 py-1 bg-gray-100 rounded text-gray-500 mt-1">
                        {inc.id}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-extrabold text-gray-950 text-sm">{inc.hospital}</h4>
                          <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full font-black ${
                            inc.criticality === 'CRITICAL' ? 'bg-red-50 text-red-650 border border-red-100' :
                            inc.criticality === 'HIGH' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                            'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          }`}>
                            {inc.criticality}
                          </span>
                        </div>
                        <div className="flex gap-4 mt-1 text-[11px] text-gray-400 font-bold">
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {inc.location}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {inc.elapsed}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-0 pt-3 sm:pt-0 border-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center font-black text-primary text-base">
                          {inc.bloodGroup}
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] font-black text-gray-400 uppercase leading-none">Units Req</p>
                          <p className="text-sm font-mono font-black text-gray-950 mt-0.5">{inc.unitsRequired} Bags</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider ${
                          inc.status === 'BROADCASTING' ? 'text-red-600 bg-red-50 border border-red-100 animate-pulse' :
                          inc.status === 'IN-TRANSIT' ? 'text-amber-600 bg-amber-50 border border-amber-100' :
                          inc.status === 'MATCHED' ? 'text-emerald-600 bg-emerald-50 border border-emerald-100' :
                          'text-slate-400 bg-slate-50 border border-slate-100'
                        }`}>
                          {inc.status}
                        </span>
                        
                        <Link 
                          to="/signup" 
                          className="p-1 px-3 bg-primary hover:bg-red-600 text-white rounded-lg text-[10px] font-black uppercase transition-all flex items-center gap-1 shrink-0"
                        >
                          Respond
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* 📊 Section 4: Premium Impact Dashboard & Monetization (id: impact-dashboard) */}
      <section 
        id="impact-dashboard" 
        className="py-24 bg-gray-50/55 border-y border-gray-150 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
            <div>
              <span className="px-3 py-1 bg-red-50 text-primary border border-red-100 text-[9px] font-black uppercase tracking-widest rounded-full inline-block">
                National Coverage Ledger
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-gray-950 uppercase tracking-tight mt-3">
                Live Impact Analytics Dashboard
              </h2>
            </div>
            
            {/* Clickable Region Selector */}
            <div className="flex bg-white p-1 rounded-xl border border-gray-200">
              {['National', 'SouthNode', 'WestNode', 'NorthNode'].map(node => (
                <button
                  key={node}
                  onClick={() => setActiveRegionHub(node)}
                  className={`px-3 py-1.5 text-[10px] uppercase font-black tracking-wide rounded-lg transition-all ${
                    activeRegionHub === node
                      ? 'bg-primary text-white'
                      : 'text-gray-400 hover:text-gray-650'
                  }`}
                >
                  {node}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Dashboard visualizer with monetization numbers too */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3 text-red-600">
                  <span className="text-[9px] font-black uppercase text-gray-400">Institutional Members</span>
                  <div className="p-2 bg-red-50 rounded-lg"><Hospital className="h-4 w-4" /></div>
                </div>
                <p className="text-3xl font-mono font-black text-gray-950">{currentStats.hospitals}</p>
              </div>
              <p className="text-[10px] text-gray-400 mt-4 leading-normal font-semibold">
                Accredited blood savings labs under system grid
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3 text-indigo-600">
                  <span className="text-[9px] font-black uppercase text-gray-400">Successful Matches</span>
                  <div className="p-2 bg-indigo-50 rounded-lg"><HeartHandshake className="h-4 w-4" /></div>
                </div>
                <p className="text-3xl font-mono font-black text-gray-950">{currentStats.matches}</p>
              </div>
              <p className="text-[10px] text-gray-400 mt-4 leading-normal font-semibold">
                Successful critical transfusions resolved
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3 text-pink-600">
                  <span className="text-[9px] font-black uppercase text-gray-400">Lives Supported</span>
                  <div className="p-2 bg-pink-50 rounded-lg"><Heart className="h-4 w-4" /></div>
                </div>
                <p className="text-3xl font-mono font-black text-primary">{currentStats.lives}</p>
              </div>
              <p className="text-[10px] text-gray-400 mt-4 leading-normal font-semibold">
                Critical patient support metrics tracked
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3 text-emerald-600">
                  <span className="text-[9px] font-black uppercase text-gray-400">Delivery Integrity SLA</span>
                  <div className="p-2 bg-emerald-50 rounded-lg"><Shield className="h-4 w-4" /></div>
                </div>
                <p className="text-3xl font-mono font-black text-gray-950">{currentStats.integrity}</p>
              </div>
              <p className="text-[10px] text-gray-400 mt-4 leading-normal font-semibold">
                Standard temperature SLA criteria fulfilled
              </p>
            </div>

          </div>

          {/* SaaS Revenue Metrics display - fully matching Indian format requested in ledger dashboards */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-gray-150">
              <div>
                <h3 className="font-extrabold text-gray-950 text-base flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  Ecosystem Revenue Model Telemetry
                </h3>
                <p className="text-xs text-gray-400 font-semibold mt-0.5">SaaS licensing & SMS broadcast alert revenue distributions</p>
              </div>
              <span className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 text-[9px] font-black uppercase rounded-full">
                Audit Status: Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Monthly Recurring Revenue</p>
                <p className="text-xl font-mono font-black text-gray-950 mt-2">{currentStats.rmr}</p>
                <div className="flex items-center gap-1 text-[9px] text-emerald-600 font-bold mt-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>+14.2% growth rate</span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Active CSR Sponsorship Contracts</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-xl font-mono font-black text-gray-950">₹3,40,000</p>
                </div>
                <span className="text-[9px] text-gray-450 font-semibold">Supports free rural clinical matching runs</span>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase leading-none">WhatsApp Broadcast Ledgers</p>
                <p className="text-xl font-mono font-black text-gray-950 mt-2">₹78,400</p>
                <span className="text-[9px] text-gray-450 font-semibold">Tethered alert credits utilized this month</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 📞 Section 5: Contact Inquiry Desk (id: contact / aligned to footer layout) */}
      <section 
        id="contact" 
        className="py-24 bg-white relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="px-3 py-1 bg-red-100 text-primary border border-red-200 text-[9px] font-black uppercase tracking-widest rounded-full inline-block">
                State Helplines Desk
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-gray-950 uppercase tracking-tight">
                Establish Institutional Contact
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                Connect directly with state coordinate officers, regional system integration specialists, or technical cloud support desks.
              </p>

              <hr className="border-gray-200" />

              <div className="space-y-4 font-semibold text-xs text-gray-700">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-gray-50 rounded-lg border border-gray-150 text-primary"><Phone className="h-4 w-4" /></div>
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase leading-none">Emergency Helplines</p>
                    <p className="mt-1">+91 1800 240 8800 (Toll Free)</p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-gray-50 rounded-lg border border-gray-150 text-primary"><Mail className="h-4 w-4" /></div>
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase leading-none">Enquiry Email Desk</p>
                    <p className="mt-1">support@lifelink.org</p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-gray-50 rounded-lg border border-gray-150 text-primary"><MapPin className="h-4 w-4" /></div>
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase leading-none">National Coordination Centre</p>
                    <p className="mt-1">Level 4, Bio-Grid Plaza, Bengaluru, Karnataka, 560001</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-gray-50/55 p-6 sm:p-10 border border-gray-150 rounded-3xl">
              <h3 className="font-extrabold text-gray-950 text-base mb-2">Submit General Coordination Request</h3>
              <p className="text-xs text-gray-450 font-medium mb-6">Our systems integration officers will verify your institution ID and route inquiries to nearby division nodes.</p>

              {formSubmitted ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-150 rounded-2xl space-y-4">
                  <div className="h-12 w-12 bg-white text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Send className="h-5 w-5" />
                  </div>
                  <h4 className="font-black text-emerald-950 text-sm uppercase">Request Forwarded Successfully</h4>
                  <p className="text-[11px] text-emerald-800 leading-normal font-semibold max-w-sm mx-auto">
                    Thank you. Your message has been logged under verification trace token. Regional safety planners will reach back out within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black text-gray-450 uppercase mb-1.5">Your Full Name / Hospital</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Dr. Rajesh Kumar" 
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full text-xs font-semibold px-4 h-11 bg-white border border-gray-200 rounded-xl outline-none focus:border-red-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black text-gray-450 uppercase mb-1.5">Official Contact Email</label>
                      <input 
                        type="email" 
                        required
                        placeholder="rajesh@heartline-care.in" 
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full text-xs font-semibold px-4 h-11 bg-white border border-gray-200 rounded-xl outline-none focus:border-red-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black text-gray-450 uppercase mb-1.5">Explain Coordination Requirement</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="e.g. requesting setup integration parameters for our regional blood storage inventory of 400 bags..." 
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full text-xs font-semibold p-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-red-400 resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3 bg-gray-950 hover:bg-gray-901 text-white font-bold text-xs uppercase rounded-xl transition-all"
                  >
                    Submit Enquiry Request
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
