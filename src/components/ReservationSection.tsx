import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Calendar as CalendarIcon,
  Clock,
  Users,
  Search,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  Utensils,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { TableAvailability, ReservationRecord } from '../types.js';

interface ReservationSectionProps {
  onViewMyReservations: () => void;
  onBackToHome: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  onViewMyReservations,
  onBackToHome
}) => {
  const { user } = useAuth();

  // Step state: 1 = Availability Criteria, 2 = Table Selection, 3 = Guest Details, 4 = Confirmed
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Criteria State
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState<string>('2026-08-25');
  const [time, setTime] = useState<string>('7:30 PM');
  const [guests, setGuests] = useState<number>(4);

  // Availability query state
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [availabilityResults, setAvailabilityResults] = useState<TableAvailability[] | null>(null);
  const [selectedTableAvailability, setSelectedTableAvailability] = useState<TableAvailability | null>(null);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);

  // Guest Details form
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequest, setSpecialRequest] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('Dinner');

  // Booking state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationRecord | null>(null);

  // Auto-fill user details if logged in
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      if (user.phone) setPhone(user.phone);
    }
  }, [user]);

  // Available Indian dining time slots
  const timeSlots = [
    { period: 'Lunch', times: ['12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM'] },
    { period: 'Dinner', times: ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM'] }
  ];

  const occasions = [
    'Dinner',
    'Lunch',
    'Family Gathering',
    'Anniversary Celebration',
    'Birthday Gathering',
    'Business Meeting',
    'Casual Outing'
  ];

  // Handle Availability Check
  const handleCheckAvailability = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsChecking(true);
    setAvailabilityError(null);
    setSelectedTableAvailability(null);

    try {
      const res = await fetch(`/api/tables/availability?date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}&guests=${guests}`);
      const data = await res.json();

      if (!res.ok) {
        setAvailabilityError(data.error || 'Failed to check availability.');
        setIsChecking(false);
        return;
      }

      setAvailabilityResults(data.tables || []);
      setCurrentStep(2);
    } catch (err) {
      setAvailabilityError('Network error checking availability. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  // Handle Table Select
  const handleSelectTable = (tableAvail: TableAvailability) => {
    if (!tableAvail.available) return;
    setSelectedTableAvailability(tableAvail);
    setCurrentStep(3);
  };

  // Handle Confirm Reservation
  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableAvailability) {
      setBookingError('Please select a table first.');
      return;
    }

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setBookingError('Please fill out all contact fields (Name, Email, and Phone Number).');
      return;
    }

    setIsSubmitting(true);
    setBookingError(null);

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableId: selectedTableAvailability.table._id,
          date,
          time,
          guests,
          name,
          email,
          phone,
          specialRequest,
          occasion
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setBookingError(data.error || 'Failed to create reservation.');
        setIsSubmitting(false);
        return;
      }

      setConfirmedReservation(data.reservation);
      setCurrentStep(4);

      // Trigger Confetti celebratory effect
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#133260', '#1E427B', '#DFCEAB', '#C9B382']
      });
    } catch (err) {
      setBookingError('Network error confirming reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setSelectedTableAvailability(null);
    setConfirmedReservation(null);
    setBookingError(null);
    setAvailabilityError(null);
  };

  return (
    <section id="reservation" className="py-24 bg-[#FAF7F0] text-[#1E293B] relative min-h-screen border-t border-[#E5DAC4] scroll-mt-20">
      
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            Table Reservations
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            Book Your Table
          </h2>
          <p className="text-[#475569] font-light text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Live table availability with instant dining confirmation. Select your preferred date, time, and seating area in C-Scheme, Jaipur.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        {/* Step Indicator Progress Bar */}
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#E5DAC4] -z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#133260] transition-all duration-500 -z-0"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            />

            {[
              { num: 1, label: 'Date & Time' },
              { num: 2, label: 'Select Table' },
              { num: 3, label: 'Guest Details' },
              { num: 4, label: 'Confirmed' }
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-8 h-8 flex items-center justify-center text-xs font-semibold transition-all ${
                    currentStep > step.num
                      ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0]'
                      : currentStep === step.num
                      ? 'bg-[#FFFFFF] border-2 border-[#133260] text-[#133260] font-bold shadow-sm'
                      : 'bg-[#FFFFFF] border border-[#E5DAC4] text-[#64748B] opacity-60'
                  }`}
                >
                  {currentStep > step.num ? <Check className="w-3.5 h-3.5" /> : step.num}
                </div>
                <span
                  className={`text-[10px] uppercase tracking-widest mt-2 hidden sm:block ${
                    currentStep >= step.num ? 'text-[#133260] font-bold' : 'text-[#64748B] opacity-50'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* STEP 1: DATE, TIME & GUEST COUNT SELECTION */}
        {/* ======================================================== */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-10 shadow-xl"
          >
            <form onSubmit={handleCheckAvailability} className="space-y-8">
              
              {/* Row 1: Date & Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Picker */}
                <div>
                  <label className="block text-[11px] uppercase tracking-widest text-[#133260] font-bold mb-2 flex items-center gap-2">
                    <CalendarIcon className="w-3.5 h-3.5 text-[#133260]" />
                    <span>Choose Dining Date</span>
                  </label>
                  <input
                    id="reservation-date-input"
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full py-3.5 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-[#1E293B] focus:outline-none focus:border-[#133260] text-xs font-mono transition-colors cursor-pointer"
                  />
                  <p className="text-[10px] text-[#64748B] mt-1.5 uppercase tracking-tight">
                    Reservations open up to 60 days in advance.
                  </p>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-[11px] uppercase tracking-widest text-[#133260] font-bold mb-2 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#133260]" />
                    <span>Number of Guests</span>
                  </label>
                  <div className="flex items-center bg-[#FAF7F0] border border-[#E5DAC4] p-1.5 justify-between">
                    <button
                      type="button"
                      id="decrease-guests-btn"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-9 h-9 bg-[#FFFFFF] hover:bg-[#F5EFE4] text-[#133260] font-bold text-base flex items-center justify-center transition-colors cursor-pointer border border-[#E5DAC4]"
                    >
                      -
                    </button>
                    <span className="font-serif text-2xl font-normal text-[#1E293B] px-4">
                      {guests} {guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      id="increase-guests-btn"
                      onClick={() => setGuests(Math.min(16, guests + 1))}
                      className="w-9 h-9 bg-[#FFFFFF] hover:bg-[#F5EFE4] text-[#133260] font-bold text-base flex items-center justify-center transition-colors cursor-pointer border border-[#E5DAC4]"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-1.5 uppercase tracking-tight">
                    For gatherings over 16 guests, please contact our restaurant directly.
                  </p>
                </div>
              </div>

              {/* Row 2: Time Selection */}
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-[#133260] font-bold mb-3 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#133260]" />
                  <span>Choose Time Slot</span>
                </label>

                <div className="space-y-4">
                  {timeSlots.map((slot) => (
                    <div key={slot.period} className="p-4 bg-[#FAF7F0] border border-[#E5DAC4]">
                      <span className="text-[10px] font-bold text-[#133260] tracking-widest uppercase mb-2.5 block">
                        {slot.period}
                      </span>
                      <div className="flex flex-wrap gap-2 sm:gap-2.5">
                        {slot.times.map((t) => (
                          <button
                            key={t}
                            type="button"
                            id={`time-slot-${t.replace(/\s+/g, '-').toLowerCase()}`}
                            onClick={() => setTime(t)}
                            className={`py-2 px-3.5 text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                              time === t
                                ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] font-bold shadow-md border border-[#133260]'
                                : 'bg-[#FFFFFF] text-[#475569] hover:text-[#133260] hover:bg-[#F5EFE4] border border-[#E5DAC4]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {availabilityError && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{availabilityError}</span>
                </div>
              )}

              {/* Submit Check */}
              <button
                id="check-availability-btn"
                type="submit"
                disabled={isChecking}
                className="w-full py-4 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-[#133260]"
              >
                {isChecking ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#FAF7F0] border-t-transparent rounded-full animate-spin" />
                    <span>Checking Table Availability...</span>
                  </div>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Check Table Availability</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* STEP 2: AVAILABLE TABLES SELECTION */}
        {/* ======================================================== */}
        {currentStep === 2 && availabilityResults && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Criteria Summary Card */}
            <div className="bg-[#FFFFFF] border border-[#E5DAC4] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#1E293B]">
                <div className="flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-[#133260]" />
                  <span className="font-semibold">{date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#133260]" />
                  <span className="font-semibold">{time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#133260]" />
                  <span className="font-semibold">{guests} Guests</span>
                </div>
              </div>

              <button
                id="modify-criteria-btn"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FAF7F0] border border-[#E5DAC4] hover:border-[#133260] text-[#133260] text-[10px] tracking-widest uppercase transition-colors cursor-pointer font-semibold"
              >
                <RotateCcw className="w-3 h-3 text-[#133260]" />
                <span>Modify Search</span>
              </button>
            </div>

            {/* Tables Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-normal text-[#133260]">
                  Available Tables & Seating
                </h3>
                <span className="text-xs text-[#133260] font-mono font-bold">
                  {availabilityResults.filter((t) => t.available).length} of {availabilityResults.length} available
                </span>
              </div>

              {availabilityResults.filter((t) => t.available).length === 0 ? (
                <div className="p-10 text-center bg-[#FFFFFF] border border-[#E5DAC4] shadow-sm">
                  <AlertCircle className="w-10 h-10 text-[#133260] mx-auto mb-3" />
                  <h4 className="font-serif text-xl text-[#1E293B]">No Tables Available For This Slot</h4>
                  <p className="text-[#475569] text-xs sm:text-sm mt-1 max-w-md mx-auto">
                    All tables matching {guests} guests are currently booked for {time} on {date}. Please select an adjacent time slot or different date.
                  </p>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="mt-5 px-6 py-3 bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] text-xs font-semibold uppercase tracking-widest hover:from-[#0E2547] hover:to-[#173562] transition-all cursor-pointer border border-[#133260]"
                  >
                    Try Another Time Slot
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availabilityResults.map((avail) => {
                    const isAvail = avail.available;
                    return (
                      <div
                        key={avail.table._id}
                        id={`table-card-${avail.table.tableNumber}`}
                        className={`p-5 border transition-all flex flex-col justify-between ${
                          isAvail
                            ? 'bg-[#FFFFFF] border-[#E5DAC4] hover:border-[#133260] shadow-sm hover:shadow-md'
                            : 'bg-[#F5EFE4] border-[#E5DAC4] opacity-50'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-serif text-lg font-normal text-[#1E293B]">
                                  Table {avail.table.tableNumber}
                                </h4>
                                <span className="text-xs text-[#64748B]">
                                  ({avail.table.name})
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#133260] bg-[#FAF7F0] px-2 py-0.5 border border-[#E5DAC4] font-medium">
                                  <MapPin className="w-3 h-3 text-[#133260]" />
                                  {avail.table.location}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#475569] bg-[#FAF7F0] px-2 py-0.5 border border-[#E5DAC4]">
                                  <Users className="w-3 h-3 text-[#133260]" />
                                  {avail.table.capacity} Seats
                                </span>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <div>
                              {isAvail ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold uppercase tracking-wider">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  Available
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-100 border border-stone-200 text-stone-500 text-[10px] uppercase tracking-wider">
                                  Reserved
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-[#475569] mt-3 font-light leading-relaxed">
                            {avail.table.description}
                          </p>

                          {!isAvail && avail.reason && (
                            <p className="text-[11px] text-[#133260] mt-2 bg-[#FAF7F0] p-2 border border-[#E5DAC4]">
                              {avail.reason}
                            </p>
                          )}
                        </div>

                        {isAvail && (
                          <div className="mt-5 pt-4 border-t border-[#E5DAC4] flex items-center justify-between">
                            <span className="text-[10px] uppercase tracking-tight text-[#64748B]">
                              90 min dining duration
                            </span>
                            <button
                              id={`select-table-btn-${avail.table.tableNumber}`}
                              onClick={() => handleSelectTable(avail)}
                              className="px-5 py-2.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] text-[10px] font-semibold tracking-widest uppercase transition-all shadow-sm flex items-center gap-1.5 cursor-pointer border border-[#133260]"
                            >
                              <span>Select Table</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* STEP 3: RESERVATION DETAILS FORM */}
        {/* ======================================================== */}
        {currentStep === 3 && selectedTableAvailability && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-10 shadow-xl"
          >
            {/* Booking Summary Header */}
            <div className="p-4 sm:p-5 bg-[#FAF7F0] border border-[#E5DAC4] mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#133260] font-bold block">
                  Selected Table
                </span>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-[#1E293B]">
                  <span className="font-semibold text-[#133260]">{selectedTableAvailability.table.name}</span>
                  <span className="opacity-30">•</span>
                  <span>{date}</span>
                  <span className="opacity-30">•</span>
                  <span>{time}</span>
                  <span className="opacity-30">•</span>
                  <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                </div>
              </div>

              <button
                onClick={() => setCurrentStep(2)}
                className="text-xs text-[#133260] hover:underline uppercase tracking-wider font-semibold cursor-pointer"
              >
                Change Table
              </button>
            </div>

            {bookingError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{bookingError}</span>
              </div>
            )}

            <form onSubmit={handleConfirmReservation} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">
                    Full Name <span className="text-[#133260] font-bold">*</span>
                  </label>
                  <input
                    id="reservation-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-sm text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">
                    Email Address <span className="text-[#133260] font-bold">*</span>
                  </label>
                  <input
                    id="reservation-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@example.in"
                    className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-sm text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">
                    Phone / Mobile Number <span className="text-[#133260] font-bold">*</span>
                  </label>
                  <input
                    id="reservation-phone-input"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98290 12345"
                    className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-sm text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">
                    Dining Occasion
                  </label>
                  <select
                    id="reservation-occasion-select"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-sm text-[#1E293B] focus:outline-none focus:border-[#133260] transition-colors cursor-pointer"
                  >
                    {occasions.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1E293B] mb-1.5">
                  Special Requests / Dietary Notes (Vegetarian, Jain, High Chair, Allergies...)
                </label>
                <textarea
                  id="reservation-special-request-input"
                  rows={3}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="e.g. Vegetarian preference, anniversary celebration, quiet table requested..."
                  className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-sm text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors resize-none"
                />
              </div>

              {/* Policy note */}
              <div className="p-4 bg-[#F5EFE4] border border-[#E5DAC4] flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#133260] shrink-0 mt-0.5" />
                <p className="text-xs text-[#334155] font-light leading-relaxed">
                  We hold your table for 20 minutes past your reserved start time. Cancellations and modifications can be made anytime through your My Bookings portal with zero cancellation charges.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5DAC4]">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full sm:w-auto px-6 py-3 border border-[#E5DAC4] bg-[#FAF7F0] text-[#1E293B] hover:bg-[#F5EFE4] text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Back to Tables
                </button>

                <button
                  id="confirm-reservation-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-[#133260]"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-[#FAF7F0] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Confirm Reservation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* STEP 4: RESERVATION CONFIRMATION CARD */}
        {/* ======================================================== */}
        {currentStep === 4 && confirmedReservation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-10 shadow-2xl relative overflow-hidden text-center"
          >
            {/* Top blue line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#133260] via-[#1E427B] to-[#133260]" />

            <div className="w-14 h-14 bg-[#133260]/10 border border-[#133260]/30 text-[#133260] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#133260] font-bold">
              Aura Dining • Modern Indian Restaurant • C-Scheme, Jaipur, Rajasthan, India
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#133260] mt-1">
              Table Reservation Confirmed ✓
            </h3>
            <p className="text-xs text-[#475569] mt-1 max-w-md mx-auto">
              We look forward to welcoming you to Aura Dining in C-Scheme, Jaipur. A confirmation reference has been linked to your booking.
            </p>

            {/* Confirmation Ticket */}
            <div className="mt-8 bg-[#FAF7F0] border border-[#E5DAC4] p-6 text-left space-y-4 shadow-inner">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5DAC4]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#64748B] block">
                    Booking Reference
                  </span>
                  <span className="font-mono text-base font-bold text-[#133260]">
                    {confirmedReservation.reservationCode}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#64748B] block">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    Confirmed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Date</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.date}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Time</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.startTime}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Party Size</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.guests} Guests</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Table</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.tableName}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Seating Area</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.tableLocation}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px] uppercase">Reserved For</span>
                  <span className="font-semibold text-[#1E293B] mt-0.5 block">{confirmedReservation.name}</span>
                </div>
              </div>

              {confirmedReservation.specialRequest && (
                <div className="pt-3 border-t border-[#E5DAC4] text-xs">
                  <span className="text-[#64748B] block text-[10px] uppercase">Special Note</span>
                  <p className="text-[#1E293B] italic mt-0.5">{confirmedReservation.specialRequest}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                id="view-my-reservations-btn"
                onClick={onViewMyReservations}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md cursor-pointer border border-[#133260]"
              >
                View My Bookings
              </button>

              <button
                id="book-another-table-btn"
                onClick={resetForm}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#FFFFFF] border border-[#133260]/30 hover:border-[#133260] text-[#133260] text-xs font-semibold tracking-widest uppercase transition-colors cursor-pointer"
              >
                Book Another Table
              </button>

              <button
                id="back-home-btn"
                onClick={onBackToHome}
                className="w-full sm:w-auto px-6 py-3.5 border border-[#E5DAC4] text-[#475569] hover:text-[#133260] hover:bg-[#FAF7F0] text-xs font-medium tracking-widest uppercase transition-colors cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};
