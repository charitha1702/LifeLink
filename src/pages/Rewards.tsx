import { Award, Trophy, Star, Zap, Flame, ChevronRight, Share2, Download, FileText, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';

const badges = [
  { id: 1, name: 'First Hero', desc: 'Completed your first donation.', icon: Award, unlocked: true, date: 'Mar 2026' },
  { id: 2, name: 'Lifesaver', desc: 'Saved more than 10 lives through donations.', icon: Star, unlocked: true, date: 'Apr 2026' },
  { id: 3, name: 'Emergency Responder', desc: 'Responded to 3 urgent requests.', icon: Zap, unlocked: false },
  { id: 4, name: 'Rare Champion', desc: 'Rare blood group donor support.', icon: Flame, unlocked: false },
];

const leaderboard = [
  { rank: 1, name: 'Amelie Watson', points: 4500, avatar: 'AW' },
  { rank: 2, name: 'Bred Pitt', points: 3800, avatar: 'BP' },
  { rank: 3, name: 'Charlie Dean', points: 3200, avatar: 'CD' },
  { rank: 4, name: 'Dianne Ross', points: 2900, avatar: 'DR' },
  { rank: 5, name: 'You', points: 2450, avatar: 'ME', current: true },
];

export default function Rewards() {
  const { user } = useAuth();
  const isEligible = user?.role === 'donor' ? user.isEligible : true;

  const certificates = [
    { id: 1, name: 'Donation Certificate', date: 'Mar 01, 2026', type: 'Official' },
    { id: 2, name: 'COVID-19 Impact Award', date: 'Jan 15, 2026', type: 'Special' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-primary rounded-[2.5rem] p-8 md:p-16 text-white mb-12 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Trophy className="h-4 w-4" />
              Level 4: Advanced Guardian
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Your Impact is Rewarded.</h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Every drop saved someone's world. Collect badges, climb the leaderboard, and unlock exclusive health benefits and partnership discounts.
            </p>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
                <p className="text-sm font-medium opacity-60">Total Points</p>
                <p className="text-3xl font-black">2,450</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
                <p className="text-sm font-medium opacity-60">Next Level</p>
                <p className="text-3xl font-black">3,000</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/3">
            <div className="relative h-64 w-64 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-white/20" />
              <div 
                className="absolute inset-0 rounded-full border-4 border-white border-t-transparent -rotate-45" 
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 75%)' }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Trophy className="h-20 w-20 mb-2 drop-shadow-xl" />
                <span className="text-sm font-bold opacity-80 uppercase">Progress</span>
                <span className="text-2xl font-black">82%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Certificates Section */}
          <section>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Your Certificates</h2>
              {isEligible && (
                <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                  <FileText className="h-4 w-4" />
                  Generate New
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certificates.map(cert => (
                <div key={cert.id} className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{cert.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{cert.type} • {cert.date}</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              ))}
              {!isEligible && (
               <div className="p-6 bg-gray-50 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
                 <Lock className="h-8 w-8 text-gray-300 mb-2" />
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Next certificate available after your next donation</p>
                 <p className="text-[10px] text-gray-400 mt-1">Eligible in {user?.daysRemaining} days</p>
               </div>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Impact Badges</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className={`
                    p-6 rounded-3xl border flex gap-6 transition-all group
                    ${badge.unlocked ? 'bg-white border-gray-100 shadow-sm' : 'bg-gray-50 border-gray-100 grayscale opacity-60'}
                  `}
                >
                  <div className={`
                    h-20 w-20 flex-shrink-0 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110
                    ${badge.unlocked ? 'bg-primary/5 text-primary' : 'bg-gray-200 text-gray-400'}
                  `}>
                    <badge.icon className="h-10 w-10" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{badge.name}</h3>
                      {badge.unlocked && <span className="text-[10px] font-bold text-primary uppercase">{badge.date}</span>}
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{badge.desc}</p>
                    {badge.unlocked && (
                      <div className="mt-4 flex gap-3">
                        <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 transition-colors">
                          <Share2 className="h-4 w-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="bg-gray-50 rounded-3xl p-8 border border-dashed border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Team Challenges</h3>
            <p className="text-gray-500 mb-6">Join forces with your college or company to multiply your impact.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className={`btn-outline ${!isEligible ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={(e) => !isEligible && e.preventDefault()}
              >
                Browse Teams
              </button>
              <button 
                className={`btn-primary ${!isEligible ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={(e) => !isEligible && e.preventDefault()}
              >
                Create Challenge
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Champions Leaderboard</h2>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            {leaderboard.map((user, idx) => (
              <div 
                key={user.rank} 
                className={`flex items-center p-5 border-b border-gray-50 last:border-0 ${user.current ? 'bg-primary/5' : ''}`}
              >
                <span className={`w-8 font-black ${idx < 3 ? 'text-primary' : 'text-gray-300'}`}>
                  {user.rank}
                </span>
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 text-sm mr-4">
                  {user.avatar}
                </div>
                <div className="flex-grow">
                  <h4 className={`text-sm font-bold ${user.current ? 'text-primary' : 'text-gray-900'}`}>{user.name}</h4>
                  <p className="text-xs text-gray-400">{user.points} points</p>
                </div>
                {user.rank === 1 && <Trophy className="h-5 w-5 text-amber-500" />}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400 px-8">Leaderboard resets every month. Top 3 donors receive a free complete health checkup voucher.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
