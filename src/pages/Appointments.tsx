import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { format, addDays, startOfToday, eachDayOfInterval } from 'date-fns';
import { useAuth } from '@/src/context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Appointments() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [showIneligibleModal, setShowIneligibleModal] = useState(false);
  const [isFirstTimeSelected, setIsFirstTimeSelected] = useState(false);
  const [medicalDeclarations, setMedicalDeclarations] = useState({
    surgeryHistory: 'No',
    chronicIllness: 'No',
    infectiousDisease: 'No',
    recentTravel: 'No',
    currentMedication: 'No'
  });

  const isFirstTime = !user?.lastDonationDate;
  const hasApprovedScreening = user?.screeningStatus === 'Approved for Donation' || user?.screeningStatus === 'Approved for Blood Donation';

  useEffect(() => {
    if (user?.role === 'donor') {
      if (isFirstTimeSelected) {
        setShowIneligibleModal(false);
      } else if (!user?.isEligible) {
        setShowIneligibleModal(true);
      } else if (isFirstTime && !hasApprovedScreening) {
        setShowIneligibleModal(true);
      }
    }
  }, [user, isFirstTime, hasApprovedScreening, isFirstTimeSelected]);

  const days = eachDayOfInterval({
    start: startOfToday(),
    end: addDays(startOfToday(), 13),
  });

  const slots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const hasAnyYesDeclaration = 
    medicalDeclarations.surgeryHistory === 'Yes' ||
    medicalDeclarations.chronicIllness === 'Yes' ||
    medicalDeclarations.infectiousDisease === 'Yes' ||
    medicalDeclarations.recentTravel === 'Yes' ||
    medicalDeclarations.currentMedication === 'Yes';

  const handleBookAppointment = async () => {
    if (!selectedSlot || !user) return;
    if (isFirstTimeSelected && hasAnyYesDeclaration) {
      alert("Ineligible - Medical Audit Required");
      return;
    }
    setIsBooking(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorId: user.id,
          donorName: user.name,
          bloodGroup: user.bloodGroup,
          camp_id: 1,
          camp_name: isFirstTimeSelected ? 'Karnataka Blood Centre - Preliminary Clinical Testing' : 'Karnataka Blood Centre, Bengaluru',
          date: format(selectedDate, 'yyyy-MM-dd'),
          time: selectedSlot,
          isFirstTimeDonor: isFirstTimeSelected,
          medicalDeclarations: isFirstTimeSelected ? medicalDeclarations : null
        })
      });
      if (res.ok) {
        setIsBooked(true);
      } else {
        const data = await res.json();
        alert(data.error || "Failed to book appointment.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred during booking.");
    } finally {
      setIsBooking(false);
    }
  };

  if (showIneligibleModal) {
    const isPendingScreening = isFirstTime && !hasApprovedScreening;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white w-full max-w-md rounded-[2.5rem] p-10 text-center shadow-2xl animate-fade-in"
        >
          <div className="h-20 w-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
            <AlertTriangle className="h-10 w-10" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-4">
            {isPendingScreening ? "Screening Requisite Pending" : "Not Eligible Yet"}
          </h3>
          <p className="text-gray-600 mb-8 font-medium">
            {isPendingScreening 
              ? "You must submit your preliminary health screening questionnaire and secure laboratory clinical clearance before scheduling normal blood donations." 
              : `Blood donation is allowed only once every 90 days. Please wait ${user?.daysRemaining} more days.`
            }
          </p>
          <div className="space-y-3">
            <button 
              onClick={() => {
                setIsFirstTimeSelected(true);
                setShowIneligibleModal(false);
              }}
              className="w-full btn-primary py-4 rounded-2xl font-bold uppercase tracking-wider text-xs"
            >
              Proceed as First-Time Donor Option
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full btn-outline py-4 rounded-2xl border-gray-250 text-gray-500 hover:bg-gray-50 font-bold uppercase tracking-wider text-xs"
            >
              Back to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="mb-12">
        <h1 className="text-3xl font-black text-gray-900 border-l-4 border-primary pl-4 mb-2">Schedule Your Donation</h1>
        <p className="text-gray-500 ml-4">Choose a convenient time to be a hero.</p>
      </div>

      <AnimatePresence mode="wait">
        {!isBooked ? (
          <motion.div 
            key="calendar"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl p-8 md:p-12 overflow-hidden relative"
          >
            <div className="relative z-10">
              
              <div className="mb-8 p-5 bg-gray-50 rounded-2xl border border-gray-150 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-gray-900">First-Time Donor clinical screening option?</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Locks standard eligibility checks and requires medical history declarations before booking initial clinical intake.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFirstTimeSelected(!isFirstTimeSelected)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition shrink-0 ${
                    isFirstTimeSelected 
                      ? 'bg-primary text-white shadow-md shadow-primary/25' 
                      : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {isFirstTimeSelected ? 'Active' : 'Bypass Draft'}
                </button>
              </div>

              <div className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900">Select Date</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase">{format(selectedDate, 'MMMM yyyy')}</p>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar snap-x">
                  {days.map((day) => {
                    const isSelected = format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
                    return (
                      <button
                        key={day.toString()}
                        onClick={() => setSelectedDate(day)}
                        className={`
                          flex-shrink-0 w-16 h-24 rounded-2xl border flex flex-col items-center justify-center transition-all snap-start
                          ${isSelected 
                            ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105' 
                            : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-white hover:border-primary/30'}
                        `}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-widest mb-2 opacity-60">
                          {format(day, 'EEE')}
                        </span>
                        <span className="text-2xl font-black">{format(day, 'd')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="font-bold text-gray-900 mb-6">Select Time Slot</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {slots.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`
                          py-3 rounded-xl border text-sm font-bold transition-all
                          ${isSelected 
                            ? 'bg-primary/10 border-primary text-primary' 
                            : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'}
                        `}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isFirstTimeSelected && (
                <div className="mb-10 bg-amber-50/45 rounded-3xl p-6 border border-amber-100">
                  <h3 className="font-bold text-gray-950 mb-1 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                    First-Time Donor Health & Medical History
                  </h3>
                  <p className="text-xs text-gray-450 mb-6">Complete these clinically mandated medical parameter checks to evaluate your safety for blood collection.</p>
                  
                  <div className="space-y-4">
                    {[
                      { key: 'surgeryHistory', label: '1. Surgery History (Any major operations in past 6 months?)' },
                      { key: 'chronicIllness', label: '2. Chronic Illnesses (Heart disease, respiratory issues, severe diabetes etc.?)' },
                      { key: 'infectiousDisease', label: '3. Infectious Diseases (Have you ever matched for HIV, HBV, Syphilis etc.?)' },
                      { key: 'recentTravel', label: '4. Recent Travel (International travel to malaria-endemic areas in past 3 months?)' },
                      { key: 'currentMedication', label: '5. Current Medication (Are you taking antibiotics or active prescription pills?)' },
                    ].map((item) => (
                      <div key={item.key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-white rounded-xl border border-gray-100">
                        <span className="text-xs font-bold text-gray-800 leading-snug">{item.label}</span>
                        <div className="flex gap-2 shrink-0">
                          {['No', 'Yes'].map((val) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setMedicalDeclarations(prev => ({
                                ...prev,
                                [item.key]: val
                              }))}
                              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                                (medicalDeclarations as any)[item.key] === val
                                  ? val === 'Yes' 
                                    ? 'bg-red-500 text-white shadow-sm' 
                                    : 'bg-green-500 text-white shadow-sm'
                                  : 'bg-gray-50 text-gray-450 border border-gray-150 hover:bg-gray-100'
                              }`}
                            >
                              {val}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {hasAnyYesDeclaration && (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="mt-6 p-4 bg-red-50 text-red-800 rounded-xl flex gap-2.5 font-bold text-xs uppercase tracking-wider items-center border border-red-200"
                    >
                      <AlertTriangle className="h-5 w-5 text-red-600 animate-pulse shrink-0" />
                      Ineligible - Medical Audit Required
                    </motion.div>
                  )}
                </div>
              )}

              <div className="bg-gray-50 rounded-2xl p-6 mb-10 flex gap-4 items-center">
                <div className="h-12 w-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Karnataka Blood Centre, Bengaluru</h4>
                  <p className="text-xs text-gray-400">45 MG Road, Bengaluru, Karnataka</p>
                </div>
              </div>

              <button
                disabled={!selectedSlot || isBooking || (isFirstTimeSelected && hasAnyYesDeclaration)}
                onClick={handleBookAppointment}
                className={`
                  w-full py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2
                  ${selectedSlot && !isBooking && (!isFirstTimeSelected || !hasAnyYesDeclaration)
                    ? 'btn-primary' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                `}
              >
                {isBooking ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Booking...
                  </>
                ) : (
                  'Confirm Appointment'
                )}
              </button>
            </div>
            <Calendar className="absolute -bottom-10 -right-10 h-64 w-64 text-primary opacity-5 rotate-12" />
          </motion.div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl p-12 text-center"
          >
            <div className="h-24 w-24 rounded-full bg-green-50 flex items-center justify-center text-green-500 mx-auto mb-8">
              <CheckCircle className="h-16 w-16" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Appointment Confirmed!</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto">
              Your appointment is scheduled for <span className="text-gray-900 font-bold">{format(selectedDate, 'PPP')}</span> at <span className="text-gray-900 font-bold">{selectedSlot}</span>.
            </p>
            
            <div className="bg-gray-50 rounded-2xl p-6 mb-10 text-left space-y-4">
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <p className="text-sm text-gray-600">Please drink plenty of water before your appointment.</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <p className="text-sm text-gray-600">Carry a valid Photo ID for verification.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 btn-primary">Add to Calendar</button>
              <button onClick={() => setIsBooked(false)} className="flex-1 btn-outline">Back to Dashboard</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
