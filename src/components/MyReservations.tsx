import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Search,
  LogIn,
  RotateCcw,
  Sparkles,
  Utensils
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { ReservationRecord } from '../types.js';

interface MyReservationsProps {
  onReserveNew: () => void;
}

export const MyReservations: React.FC<MyReservationsProps> = ({ onReserveNew }) => {
  const { user, token, openAuthModal } = useAuth();
  const [emailInput, setEmailInput] = useState('');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [reservations, setReservations] = useState<{ upcoming: ReservationRecord[]; past: ReservationRecord[] }>({
    upcoming: [],
    past: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Cancellation modal state
  const [cancellingReservation, setCancellingReservation] = useState<ReservationRecord | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const fetchReservations = async (emailOverride?: string) => {
    const targetEmail = emailOverride || emailInput || user?.email;
    if (!token && !targetEmail) return;

    setLoading(true);
    setError(null);

    try {
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      let url = '/api/reservations/my';
      if (targetEmail) {
        url += `?email=${encodeURIComponent(targetEmail)}`;
      }

      const res = await fetch(url, { headers });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not fetch your reservations.');
        setReservations({ upcoming: [], past: [] });
      } else {
        setReservations({
          upcoming: data.upcoming || [],
          past: data.past || []
        });
      }
    } catch (err) {
      setError('Network error loading reservations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchReservations(user.email);
    }
  }, [user]);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      fetchReservations(emailInput.trim());
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancellingReservation) return;
    setIsCancelling(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch(`/api/reservations/${cancellingReservation._id}`, {
        method: 'DELETE',
        headers,
        body: JSON.stringify({
          email: cancellingReservation.email
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to cancel reservation.');
      } else {
        setSuccessMsg(`Reservation ${cancellingReservation.reservationCode} has been cancelled and the table has been released.`);
        setCancellingReservation(null);
        // Refresh list
        fetchReservations();
      }
    } catch (err) {
      setError('Network error cancelling reservation.');
    } finally {
      setIsCancelling(false);
    }
  };

  const listToShow = activeTab === 'upcoming' ? reservations.upcoming : reservations.past;

  return (
    <section id="my-reservations" className="py-24 bg-[#FAF7F0] text-[#1E293B] min-h-screen relative border-t border-[#E5DAC4]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            Guest Portal
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            My Bookings & History
          </h2>
          <p className="text-[#475569] font-light text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Review your upcoming dining reservations in C-Scheme, Jaipur, view details, or cancel your booking.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        {/* Notifications */}
        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
            <button onClick={() => setSuccessMsg(null)} className="text-emerald-700 hover:text-emerald-900 font-semibold cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
            <button onClick={() => setError(null)} className="text-red-700 hover:text-red-900 font-semibold cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* User Lookup Bar if not logged in or lookup by email */}
        {!user && (
          <div className="mb-10 bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-serif font-normal text-[#133260]">
                  Look Up Bookings by Email
                </h3>
                <p className="text-xs text-[#475569] mt-1 font-light">
                  Enter the email address you provided when reserving, or sign in to your account.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <form onSubmit={handleLookupSubmit} className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    id="lookup-email-input"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="guest@example.in"
                    className="py-2.5 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] w-full sm:w-64"
                  />
                  <button
                    id="lookup-reservations-btn"
                    type="submit"
                    className="p-2.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] text-[#FAF7F0] transition-colors shrink-0 cursor-pointer shadow-sm"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>

                <span className="text-xs text-[#64748B]">or</span>

                <button
                  id="portal-signin-btn"
                  onClick={() => openAuthModal('login')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E5DAC4] bg-[#FAF7F0] hover:bg-[#F5EFE4] text-[#133260] text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#133260]" />
                  <span>Sign In</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab Selection: Upcoming vs Past */}
        <div className="flex items-center justify-between mb-8 border-b border-[#E5DAC4] pb-4">
          <div className="flex items-center gap-3">
            <button
              id="upcoming-reservations-tab"
              onClick={() => setActiveTab('upcoming')}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] shadow-sm border border-[#133260]'
                  : 'bg-[#FFFFFF] text-[#475569] hover:text-[#133260] border border-[#E5DAC4]'
              }`}
            >
              Upcoming Bookings ({reservations.upcoming.length})
            </button>
            <button
              id="past-reservations-tab"
              onClick={() => setActiveTab('past')}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === 'past'
                  ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] shadow-sm border border-[#133260]'
                  : 'bg-[#FFFFFF] text-[#475569] hover:text-[#133260] border border-[#E5DAC4]'
              }`}
            >
              Past Bookings ({reservations.past.length})
            </button>
          </div>

          <button
            onClick={() => fetchReservations()}
            disabled={loading}
            title="Refresh list"
            className="p-2 bg-[#FFFFFF] border border-[#E5DAC4] text-[#133260] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center text-[#1E293B]">
            <div className="w-8 h-8 border-2 border-[#133260] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-[#64748B] uppercase tracking-wider">Fetching your reservations...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && listToShow.length === 0 && (
          <div className="py-16 px-6 text-center bg-[#FFFFFF] border border-[#E5DAC4] shadow-sm">
            <Utensils className="w-8 h-8 text-[#133260] opacity-70 mx-auto mb-3" />
            <h4 className="font-serif text-xl text-[#1E293B]">
              {activeTab === 'upcoming' ? 'No Upcoming Reservations' : 'No Past Reservations Found'}
            </h4>
            <p className="text-[#475569] text-xs sm:text-sm mt-1 max-w-sm mx-auto font-light">
              {activeTab === 'upcoming'
                ? 'You do not have any active table bookings. Reserve a table now to secure your dining spot in C-Scheme, Jaipur.'
                : 'Your completed or cancelled dining bookings will be shown here.'}
            </p>
            {activeTab === 'upcoming' && (
              <button
                id="empty-reserve-cta-btn"
                onClick={onReserveNew}
                className="mt-5 px-6 py-3 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer shadow-md border border-[#133260]"
              >
                Reserve a Table
              </button>
            )}
          </div>
        )}

        {/* Reservations List */}
        {!loading && listToShow.length > 0 && (
          <div className="space-y-4">
            {listToShow.map((res: ReservationRecord) => {
              const isUpcoming = res.status === 'confirmed' && activeTab === 'upcoming';
              return (
                <motion.div
                  key={res._id}
                  id={`reservation-card-${res.reservationCode}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-[#FFFFFF] border border-[#E5DAC4] hover:border-[#133260] transition-all shadow-sm hover:shadow-md flex flex-col md:flex-row justify-between gap-6"
                >
                  {/* Left info */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#133260] bg-[#FAF7F0] px-2.5 py-1 border border-[#E5DAC4]">
                        {res.reservationCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 ${
                          res.status === 'confirmed'
                            ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                            : 'bg-stone-100 border border-stone-200 text-stone-500'
                        }`}
                      >
                        {res.status === 'confirmed' ? (
                          <>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                            Confirmed
                          </>
                        ) : (
                          <>Cancelled</>
                        )}
                      </span>
                      {res.occasion && (
                        <span className="text-[10px] uppercase tracking-wider text-[#133260] bg-[#FAF7F0] px-2 py-0.5 border border-[#E5DAC4] font-medium">
                          {res.occasion}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#133260] shrink-0" />
                        <div>
                          <span className="text-[#64748B] block text-[10px] uppercase">Date</span>
                          <span className="font-medium text-[#1E293B]">{res.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#133260] shrink-0" />
                        <div>
                          <span className="text-[#64748B] block text-[10px] uppercase">Time</span>
                          <span className="font-medium text-[#1E293B]">{res.startTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-[#133260] shrink-0" />
                        <div>
                          <span className="text-[#64748B] block text-[10px] uppercase">Party Size</span>
                          <span className="font-medium text-[#1E293B]">{res.guests} Guests</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#133260] shrink-0" />
                        <div>
                          <span className="text-[#64748B] block text-[10px] uppercase">Table</span>
                          <span className="font-medium text-[#1E293B]">{res.tableName}</span>
                        </div>
                      </div>
                    </div>

                    {res.specialRequest && (
                      <div className="text-xs text-[#334155] bg-[#FAF7F0] p-3 border border-[#E5DAC4] font-light">
                        <span className="text-[#133260] uppercase tracking-wider text-[10px] font-bold block mb-0.5">Special Requests: </span>
                        {res.specialRequest}
                      </div>
                    )}
                  </div>

                  {/* Right actions */}
                  {isUpcoming && (
                    <div className="flex flex-row md:flex-col items-center justify-end md:justify-center gap-2 shrink-0 border-t md:border-t-0 md:border-l border-[#E5DAC4] pt-4 md:pt-0 md:pl-6">
                      <button
                        id={`cancel-res-btn-${res.reservationCode}`}
                        onClick={() => setCancellingReservation(res)}
                        className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Cancel Booking</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Cancellation Confirmation Modal */}
      <AnimatePresence>
        {cancellingReservation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF7F0] border border-[#E5DAC4] max-w-md w-full p-6 text-[#1E293B] shadow-2xl relative"
            >
              <div className="w-12 h-12 bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl font-normal text-[#133260]">
                Cancel Table Reservation?
              </h3>
              <p className="text-xs text-[#475569] mt-2 leading-relaxed font-light">
                Are you sure you want to cancel reservation <strong className="text-[#133260] font-bold">{cancellingReservation.reservationCode}</strong> on <strong className="text-[#1E293B] font-semibold">{cancellingReservation.date} at {cancellingReservation.startTime}</strong>?
                This will release <strong className="text-[#1E293B] font-semibold">{cancellingReservation.tableName}</strong> for other guests immediately.
              </p>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCancellingReservation(null)}
                  disabled={isCancelling}
                  className="px-4 py-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-[#1E293B] text-xs uppercase tracking-wider transition-colors cursor-pointer hover:bg-[#F5EFE4]"
                >
                  Keep Booking
                </button>

                <button
                  id="confirm-cancel-dialog-btn"
                  type="button"
                  onClick={handleConfirmCancel}
                  disabled={isCancelling}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                >
                  {isCancelling ? 'Releasing table...' : 'Yes, Cancel Reservation'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
