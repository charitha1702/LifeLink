import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Calendar, Users, Phone, ArrowUpDown, Navigation, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';

interface Camp {
  id: number;
  name: string;
  organizer: string;
  address: string;
  date: string;
  time: string;
  location: string;
  coordinates: { lat: number; lng: number };
  donorsRegistered: number;
  availableSlots: number;
  contact: string;
  urgency: 'Normal' | 'High' | 'Critical';
  neededGroups: string[];
  distance?: number;
}

const initialCamps: Camp[] = [
  {
    id: 1,
    name: 'Koramangala Blood Drive',
    organizer: 'Karnataka Red Cross Society',
    address: '45 MG Road, Bengaluru, Karnataka',
    date: '2026-05-20',
    time: '09:00 AM - 05:00 PM',
    location: 'Koramangala',
    coordinates: { lat: 12.9345, lng: 77.6101 },
    donorsRegistered: 45,
    availableSlots: 20,
    contact: '+91 98765 43210',
    urgency: 'Normal',
    neededGroups: ['O+', 'A-', 'B+']
  },
  {
    id: 2,
    name: 'Jayanagar Health Fair',
    organizer: 'Bengaluru Youth Blood Donors',
    address: 'Jayanagar 4th Block, Bengaluru',
    date: '2026-05-22',
    time: '10:00 AM - 04:00 PM',
    location: 'Jayanagar',
    coordinates: { lat: 12.9250, lng: 77.5897 },
    donorsRegistered: 120,
    availableSlots: 5,
    contact: '+91 98450 12345',
    urgency: 'High',
    neededGroups: ['O-', 'AB-', 'A+']
  },
  {
    id: 3,
    name: 'Hubballi Vidyanagar Emergency Drive',
    organizer: 'KIMS Hospital, Hubballi',
    address: 'Hubballi Vidyanagar, Karnataka',
    date: '2026-05-16',
    time: '08:00 AM - 08:00 PM',
    location: 'Hubballi',
    coordinates: { lat: 15.3647, lng: 75.1240 },
    donorsRegistered: 85,
    availableSlots: 12,
    contact: '+91 80234 56789',
    urgency: 'Critical',
    neededGroups: ['O-', 'B-', 'AB-']
  },
];

// Helper to calculate distance in km using Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

export default function NearbyCamps() {
  const { user } = useAuth();
  const [camps, setCamps] = useState<Camp[]>(initialCamps);
  const isEligible = user?.role === 'donor' ? user.isEligible : true;
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  const [sortBy, setSortBy] = useState<'distance' | 'date' | 'urgency'>('distance');
  const [filterGroup, setFilterGroup] = useState<string>('All');
  const [filterUrgency, setFilterUrgency] = useState<string>('All');

  // Booking Modal State
  const [selectedCamp, setSelectedCamp] = useState<Camp | null>(null);
  const [bookingForm, setBookingForm] = useState({
    donorName: '',
    bloodGroup: '',
    phone: '',
    email: '',
    timeSlot: '',
    healthDeclaration: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchCamps();
    requestLocation();
  }, []);

  const fetchCamps = async () => {
    try {
      const res = await fetch('/api/camps');
      if (res.ok) {
        const data = await res.json();
        setCamps(data);
      }
    } catch (err) {
      console.error("Failed to fetch camps", err);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCamp) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          camp_id: selectedCamp.id,
          ...bookingForm
        })
      });

      if (res.ok) {
        setSuccessMessage("Appointment booked successfully! Thank you for saving lives.");
        setTimeout(() => setSuccessMessage(null), 5000);
        setSelectedCamp(null);
        setBookingForm({
          donorName: '',
          bloodGroup: '',
          phone: '',
          email: '',
          timeSlot: '',
          healthDeclaration: false
        });
        fetchCamps(); // Refresh slots
      }
    } catch (err) {
      console.error("Booking failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('denied');
      return;
    }

    setLocationStatus('requesting');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationStatus('granted');
      },
      () => {
        setLocationStatus('denied');
      }
    );
  };

  const processedCamps = camps
    .map(camp => ({
      ...camp,
      distance: userLocation 
        ? calculateDistance(userLocation.lat, userLocation.lng, camp.coordinates.lat, camp.coordinates.lng)
        : undefined
    }))
    .filter(camp => {
      const matchesSearch = camp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          camp.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGroup = filterGroup === 'All' || camp.neededGroups.includes(filterGroup);
      const matchesUrgency = filterUrgency === 'All' || camp.urgency === filterUrgency;
      return matchesSearch && matchesGroup && matchesUrgency;
    })
    .sort((a, b) => {
      if (sortBy === 'distance' && a.distance !== undefined && b.distance !== undefined) {
        return a.distance - b.distance;
      }
      if (sortBy === 'date') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'urgency') {
        const priority = { 'Critical': 0, 'High': 1, 'Normal': 2 };
        return priority[a.urgency] - priority[b.urgency] as any;
      }
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-3"
          >
            <AlertCircle className="h-5 w-5" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Nearby Camps</h1>
        <p className="text-gray-500 mt-2 text-lg">Find the nearest blood donation camp and save lives.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:w-72 space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search location..."
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-primary focus:border-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Sort By</label>
              <select 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="distance">Nearest First</option>
                <option value="date">Earliest Date</option>
                <option value="urgency">Most Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Blood Group</label>
              <select 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                value={filterGroup}
                onChange={(e) => setFilterGroup(e.target.value)}
              >
                <option value="All">All Groups</option>
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Urgency</label>
              <select 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                value={filterUrgency}
                onChange={(e) => setFilterUrgency(e.target.value)}
              >
                <option value="All">All Levels</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
              </select>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Navigation className="h-4 w-4 text-primary" />
              Location Status
            </h4>
            {locationStatus === 'granted' ? (
              <p className="text-xs text-green-600 font-medium">Using live GPS for accurate distance.</p>
            ) : locationStatus === 'requesting' ? (
              <p className="text-xs text-gray-500 animate-pulse">Requesting GPS access...</p>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-amber-600 font-medium flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  Location access denied.
                </p>
                <button 
                  onClick={requestLocation}
                  className="w-full py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-bold text-gray-600 hover:bg-gray-50 transition-colors uppercase tracking-wider"
                >
                  Enable GPS
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main List */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {processedCamps.map((camp, idx) => (
                <motion.div
                  layout
                  key={camp.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`
                    bg-white rounded-[2rem] border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all group
                    ${camp.urgency === 'Critical' ? 'ring-2 ring-primary/20' : ''}
                  `}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className={`
                        px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                        ${camp.urgency === 'Critical' ? 'bg-primary text-white' : camp.urgency === 'High' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}
                      `}>
                        {camp.urgency}
                      </span>
                    </div>
                    {camp.distance !== undefined && (
                      <span className="text-sm font-bold text-gray-400 flex items-center gap-1">
                        <Navigation className="h-3 w-3" />
                        {camp.distance.toFixed(1)} km away
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-gray-900 mb-2">{camp.name}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      {camp.address}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {camp.date} • {camp.time}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Needed Groups</label>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {camp.neededGroups.map(g => (
                        <span key={g} className="px-2 py-1 bg-gray-50 rounded-lg text-xs font-bold text-gray-600 border border-gray-100">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="h-6 w-6 rounded-full bg-gray-200 border-2 border-white" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-gray-400">{camp.availableSlots} Slots Left</span>
                    </div>
                    <button 
                      onClick={() => {
                        if (!isEligible) {
                          alert(`You are not eligible to donate yet. Please wait ${user?.daysRemaining} more days.`);
                        } else {
                          setSelectedCamp(camp);
                        }
                      }}
                      className={`py-2 px-6 text-sm font-bold rounded-xl transition-all ${
                        isEligible 
                          ? 'bg-primary text-white hover:bg-primary/90' 
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isEligible ? 'Book Appointment' : `Eligible in ${user?.daysRemaining}d`}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {selectedCamp && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                >
                  <div className="md:w-1/3 bg-primary p-8 text-white">
                    <h3 className="text-2xl font-black mb-6">Booking Details</h3>
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Camp</p>
                        <p className="font-bold">{selectedCamp.name}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Organizer</p>
                        <p className="font-bold">{selectedCamp.organizer}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">When</p>
                        <p className="font-bold">{selectedCamp.date}</p>
                        <p className="text-sm text-white/80">{selectedCamp.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:w-2/3 p-8 overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-xl font-bold text-gray-900">Donor Information</h4>
                      <button onClick={() => setSelectedCamp(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <AlertCircle className="h-5 w-5 text-gray-400 rotate-45" />
                      </button>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                            value={bookingForm.donorName}
                            onChange={e => setBookingForm({...bookingForm, donorName: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Blood Group</label>
                          <select 
                            required
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                            value={bookingForm.bloodGroup}
                            onChange={e => setBookingForm({...bookingForm, bloodGroup: e.target.value})}
                          >
                            <option value="">Select</option>
                            {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(g => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone</label>
                          <input 
                            required
                            type="tel" 
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                            value={bookingForm.phone}
                            onChange={e => setBookingForm({...bookingForm, phone: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Preferred Slot</label>
                          <select 
                            required
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                            value={bookingForm.timeSlot}
                            onChange={e => setBookingForm({...bookingForm, timeSlot: e.target.value})}
                          >
                            <option value="">Select Slot</option>
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="02:00 PM">02:00 PM</option>
                            <option value="04:00 PM">04:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                        <input 
                          required
                          type="email" 
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-primary"
                          value={bookingForm.email}
                          onChange={e => setBookingForm({...bookingForm, email: e.target.value})}
                        />
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <input 
                          required
                          type="checkbox" 
                          id="declaration" 
                          className="mt-1"
                          checked={bookingForm.healthDeclaration}
                          onChange={e => setBookingForm({...bookingForm, healthDeclaration: e.target.checked})}
                        />
                        <label htmlFor="declaration" className="text-xs text-gray-500 leading-relaxed font-medium">
                          I declare that I have not had any viral illness or surgery in the last 6 months and I am currently in good health.
                        </label>
                      </div>

                      <button 
                        disabled={isSubmitting}
                        type="submit" 
                        className="w-full btn-primary py-3 rounded-2xl text-lg flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : 'Confirm Appointment'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {processedCamps.length === 0 && (
            <div className="text-center py-20">
              <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <Search className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">No camps found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
