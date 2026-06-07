import { motion } from 'motion/react';
import { ShieldAlert, Droplets, Bell, Heart, CheckCircle, ChevronRight, UserPlus } from 'lucide-react';
import { useState } from 'react';

export default function RareBloodRegistry() {
  const [isRegistered, setIsRegistered] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
        <div className="lg:col-span-12 xl:col-span-6 mb-12 lg:mb-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldAlert className="h-4 w-4" />
            Priority Network
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            Rare Blood Group Registry
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-10">
            Donors with rare blood types (AB-, O-, B-, etc.) are the backbone of emergency care. Join our priority notification network to be reached instantly when your specific match is needed.
          </p>
          
          <div className="space-y-6">
            {[
              { title: 'Priority Alerts', desc: 'Receive instant SMS and App notifications for matched emergencies.', icon: Bell },
              { title: 'Rapid Response Team', desc: 'Join a specialized cohort of donors for critical shortages.', icon: Heart },
              { title: 'Enhanced Rewards', desc: 'Earn double points and exclusive recognition for your rare gift.', icon: CheckCircle },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{feature.title}</h4>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Enrollment Form</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Blood Group</label>
                    <div className="h-12 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-100 font-bold text-lg text-primary">AB-</div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Genotype (Optional)</label>
                    <input className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-sm focus:ring-primary focus:border-primary" placeholder="e.g. Rh null" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Emergency Contact</label>
                  <input className="w-full h-12 px-4 bg-gray-50 rounded-xl border border-gray-100 text-sm focus:ring-primary focus:border-primary" placeholder="+91 99000-00000" />
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                  <div className="flex items-start gap-4">
                    <input type="checkbox" id="consent" className="mt-1 h-4 w-4 text-primary rounded border-gray-300" />
                    <label htmlFor="consent" className="text-sm text-gray-600 leading-relaxed">
                      I consent to receive high-priority emergency notifications and share my availability with verified hospitals in my region.
                    </label>
                  </div>
                </div>

                <button 
                  onClick={() => setIsRegistered(true)}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
                >
                  <UserPlus className="h-5 w-5" />
                  Request Enrollment
                </button>
              </div>
            </div>
            
            {isRegistered && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="h-20 w-20 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enrollment Requested</h3>
                <p className="text-gray-500 mb-8">Our medical team will verify your blood group details and activate your priority status within 24 hours.</p>
                <button 
                  onClick={() => setIsRegistered(false)}
                  className="btn-outline"
                >
                  Done
                </button>
              </motion.div>
            )}

            <Droplets className="absolute -top-10 -right-10 h-40 w-40 text-primary opacity-5 rotate-12" />
          </motion.div>
        </div>
      </div>

      <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8">
        {['O-', 'AB-', 'B-', 'A-'].map((g) => (
          <div key={g} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 text-center">
            <h4 className="text-3xl font-black text-gray-900 mb-2">{g}</h4>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Requests: {Math.floor(Math.random() * 5)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
