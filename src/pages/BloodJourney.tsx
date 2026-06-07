import { motion } from 'motion/react';
import { Droplets, ShieldCheck, Warehouse, Truck, Heart, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Donation Completed',
    date: 'March 15, 2026',
    location: 'Koramangala Blood Drive',
    desc: 'You donated 450ml of O+ blood at Bengaluru. Initial health check: Everything looks great!',
    icon: Droplets,
    status: 'completed',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    id: 2,
    title: 'Testing & Screening',
    date: 'March 16, 2026',
    desc: 'Your blood is undergoing rigorous screening for infectious diseases and cross-matching.',
    icon: ShieldCheck,
    status: 'completed',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    id: 3,
    title: 'Stored in Blood Bank',
    date: 'March 18, 2026',
    desc: 'Blood component separation completed (Platelets, Plasma, RBC). Stored at optimal conditions.',
    icon: Warehouse,
    status: 'current',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    id: 4,
    title: 'Allocated to Hospital',
    desc: 'Patient match found. Ready for transport to emergency care.',
    icon: Truck,
    status: 'upcoming',
    color: 'text-gray-300',
    bg: 'bg-gray-50',
  },
  {
    id: 5,
    title: 'Saved a Life',
    desc: 'Blood transfusion successful. You have officially changed a life today.',
    icon: Heart,
    status: 'upcoming',
    color: 'text-gray-300',
    bg: 'bg-gray-50',
  },
];

export default function BloodJourney() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">The Journey of Your Gift</h1>
        <p className="text-lg text-gray-500">Ever wondered what happens after you donate? Follow your 450ml of hope.</p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-gray-100 -translate-x-1/2 hidden md:block" />
        
        <div className="space-y-12 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Content Panel */}
              <div className="flex-1 w-full md:w-auto">
                <div className={`p-8 rounded-[2rem] border transition-all ${step.status === 'current' ? 'bg-white border-primary shadow-xl shadow-primary/5' : 'bg-white border-gray-100 shadow-sm'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${step.status === 'completed' ? 'bg-green-100 text-green-600' : step.status === 'current' ? 'bg-primary/20 text-primary' : 'bg-gray-100 text-gray-400'}`}>
                      {step.status}
                    </span>
                    {step.date && <span className="text-xs text-gray-400 font-medium">{step.date}</span>}
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>

              {/* Icon / Center Dot */}
              <div className="relative z-10">
                <div className={`h-16 w-16 rounded-full flex items-center justify-center border-4 border-white shadow-lg ${step.bg}`}>
                  <step.icon className={`h-8 w-8 ${step.color}`} />
                </div>
              </div>

              {/* Spacer for 50/50 look */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-24 p-12 bg-gray-50 rounded-[3rem] border border-gray-100 text-center relative overflow-hidden">
        <div className="relative z-10">
          <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">One Donation, 3 Components, 3 Lives Saved.</h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-8">
            Your whole blood donation is often separated into red cells, plasma, and platelets, potentially helping three different patients.
          </p>
          <button className="btn-primary inline-flex items-center gap-2">
            Share Your Journey <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <Droplets className="absolute -top-10 -left-10 h-40 w-40 text-primary opacity-10 rotate-12" />
        <Droplets className="absolute -bottom-10 -right-10 h-40 w-40 text-primary opacity-10 -rotate-12" />
      </div>
    </div>
  );
}
