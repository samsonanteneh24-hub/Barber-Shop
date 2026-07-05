import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  Check,
  ChevronRight,
  ChevronLeft,
  User,
  Scissors,
  Phone,
  Mail,
  MessageSquare,
  Loader2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { api, BookingRequest, OWNER } from "../api/api";
import { useServices, useAvailableSlots } from "../api/useData";

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Date & Time" },
  { id: 3, label: "Your Details" },
];

export default function Booking() {
  const { data: services } = useServices();

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ code?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: slots, loading: slotsLoading } = useAvailableSlots(date);

  const dateOptions = useMemo(() => {
    const arr: { value: string; label: string; day: string; disabled: boolean }[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const value = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const day = d.toLocaleDateString("en-US", { weekday: "short" });
      // Closed on Mondays (matches the local backend)
      const disabled = d.getDay() === 1;
      arr.push({ value, label, day, disabled });
    }
    return arr;
  }, []);

  const selectedService = services.find((s) => s.id === serviceId);

  const canNextFromStep = (s: number) => {
    if (s === 1) return !!serviceId;
    if (s === 2) return !!date && !!time;
    if (s === 3) return name.trim() && phone.trim() && email.trim();
    return false;
  };

  const handleSubmit = async () => {
    if (!canNextFromStep(3)) return;
    setSubmitting(true);
    setError(null);
    try {
      const payload: BookingRequest = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        serviceId,
        barberId: OWNER.id,
        date,
        time,
        notes: notes.trim() || undefined,
      };
      const res = await api.createBooking(payload);
      setSuccess({ code: res.confirmationCode });
      // Smooth scroll to the success message
      setTimeout(() => {
        document
          .getElementById("booking")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } catch (e: any) {
      setError(e?.message || "Could not complete booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setServiceId("");
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setSuccess(null);
    setError(null);
  };

  useEffect(() => {
    setTime("");
  }, [date]);

  // Success state
  if (success) {
    return (
      <section id="booking" className="relative py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl glass-strong p-8 sm:p-12 lg:p-14 text-center overflow-hidden"
          >
            <div className="absolute -inset-1 gold-bg-gradient opacity-10 blur-2xl" />
            <div className="relative">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full gold-bg-gradient shadow-2xl shadow-gold/30"
              >
                <Check className="h-9 w-9 text-matte-black" strokeWidth={3} />
              </motion.div>
              <h3 className="mt-7 font-serif text-3xl sm:text-4xl text-soft-white">
                You're booked in
              </h3>
              <p className="mt-3 text-soft-gray text-sm sm:text-base">
                We've emailed{" "}
                <span className="text-soft-white break-all">{email}</span> with
                your confirmation.
              </p>
              {success.code && (
                <div className="mt-7 inline-flex flex-col items-center rounded-2xl border border-gold/30 bg-gold/5 px-7 py-4 sm:px-8 sm:py-5">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    Confirmation
                  </span>
                  <span className="mt-1 font-serif text-2xl sm:text-3xl text-soft-white tracking-wider">
                    {success.code}
                  </span>
                </div>
              )}
              <div className="mt-7 text-sm text-soft-gray space-y-1">
                <p className="text-soft-white font-medium">
                  {selectedService?.name}
                </p>
                <p>
                  {date &&
                    new Date(date + "T00:00:00").toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                  at {time}
                </p>
                <p>with {OWNER.name}</p>
              </div>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 py-3 text-sm font-semibold text-matte-black w-full sm:w-auto justify-center"
                >
                  Book another visit
                </button>
                <a
                  href="#home"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-soft-white w-full sm:w-auto justify-center hover:border-gold/50 transition-colors"
                >
                  Back to home
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="booking"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />
      <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4"
          >
            Reserve Your Seat
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Book a session
            <br />
            <span className="gold-gradient italic">with {OWNER.name}.</span>
          </motion.h2>
          <p className="mt-4 sm:mt-5 text-soft-gray text-sm sm:text-base">
            Three quick steps. We'll confirm by email within the hour.
          </p>
        </div>

        <div className="mt-12 lg:mt-14 grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl glass-strong p-5 sm:p-8 lg:p-10">
              {/* Stepper */}
              <div className="mb-8 sm:mb-10 flex items-center justify-between">
                {STEPS.map((s, i) => (
                  <div
                    key={s.id}
                    className="flex items-center flex-1 last:flex-none"
                  >
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                      <div
                        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition-all ${
                          step > s.id
                            ? "gold-bg-gradient text-matte-black"
                            : step === s.id
                            ? "bg-white/10 text-gold ring-2 ring-gold/40"
                            : "bg-white/5 text-soft-gray"
                        }`}
                      >
                        {step > s.id ? (
                          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={3} />
                        ) : (
                          s.id
                        )}
                      </div>
                      <span
                        className={`text-[9px] sm:text-[10px] uppercase tracking-widest hidden sm:block ${
                          step >= s.id ? "text-soft-white" : "text-soft-gray"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-px mx-2 mb-5 sm:mb-7 transition-colors ${
                          step > s.id ? "bg-gold" : "bg-white/10"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {/* Step 1 - Service */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-serif text-xl sm:text-2xl text-soft-white mb-1">
                      Choose your service
                    </h3>
                    <p className="text-sm text-soft-gray mb-5 sm:mb-6">
                      What can {OWNER.name} do for you today?
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {services.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setServiceId(s.id)}
                          className={`group text-left rounded-2xl border p-4 transition-all active:scale-[0.99] ${
                            serviceId === s.id
                              ? "border-gold bg-gold/5"
                              : "border-white/10 hover:border-white/30 bg-white/[0.02]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="font-serif text-base sm:text-lg text-soft-white">
                                {s.name}
                              </p>
                              <p className="text-[11px] sm:text-xs text-soft-gray mt-1 line-clamp-2">
                                {s.description}
                              </p>
                              <div className="mt-2.5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-soft-gray">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {s.duration}m
                                </span>
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="font-serif text-lg sm:text-xl text-gold">
                                ${s.price}
                              </p>
                              {serviceId === s.id && (
                                <Check
                                  className="h-4 w-4 text-gold ml-auto mt-1"
                                  strokeWidth={3}
                                />
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2 - Date & Time */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-serif text-xl sm:text-2xl text-soft-white mb-1">
                      Pick a date & time
                    </h3>
                    <p className="text-sm text-soft-gray mb-5 sm:mb-6">
                      Mondays are {OWNER.name}'s day off.
                    </p>

                    <div className="mb-7 sm:mb-8">
                      <p className="text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-3">
                        Select Date
                      </p>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 sm:-mx-1 sm:px-1">
                        {dateOptions.map((d) => (
                          <button
                            key={d.value}
                            onClick={() => !d.disabled && setDate(d.value)}
                            disabled={d.disabled}
                            className={`flex-shrink-0 flex flex-col items-center justify-center min-w-[68px] sm:min-w-[72px] py-2.5 sm:py-3 px-2.5 sm:px-3 rounded-2xl border transition-all ${
                              d.disabled
                                ? "border-white/5 text-soft-gray/30 cursor-not-allowed"
                                : date === d.value
                                ? "border-gold gold-bg-gradient text-matte-black"
                                : "border-white/10 text-soft-white hover:border-white/30 active:scale-95"
                            }`}
                          >
                            <span
                              className={`text-[9px] sm:text-[10px] uppercase tracking-widest ${
                                d.disabled
                                  ? "text-soft-gray/30"
                                  : date === d.value
                                  ? "text-matte-black/70"
                                  : "text-soft-gray"
                              }`}
                            >
                              {d.day}
                            </span>
                            <span className="font-serif text-lg sm:text-xl mt-0.5">
                              {d.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-3">
                        Available Times
                      </p>
                      {!date ? (
                        <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-soft-gray">
                          Please select a date first
                        </div>
                      ) : slotsLoading ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-5 w-5 text-gold animate-spin" />
                        </div>
                      ) : slots.every((s) => !s.available) ? (
                        <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-soft-gray">
                          {OWNER.name} is fully booked this day. Try another date.
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {slots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() => slot.available && setTime(slot.time)}
                              disabled={!slot.available}
                              className={`py-2.5 rounded-xl text-sm font-medium border transition-all active:scale-95 ${
                                time === slot.time
                                  ? "border-gold gold-bg-gradient text-matte-black"
                                  : slot.available
                                  ? "border-white/10 text-soft-white hover:border-gold/50"
                                  : "border-white/5 text-soft-gray/40 cursor-not-allowed line-through"
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 3 - Details */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-serif text-xl sm:text-2xl text-soft-white mb-1">
                      Your details
                    </h3>
                    <p className="text-sm text-soft-gray mb-5 sm:mb-6">
                      We'll only use these to confirm your visit.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-1.5">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-soft-gray pointer-events-none" />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            autoComplete="name"
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/50 focus:outline-none focus:border-gold/60 focus:bg-white/[0.06] transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-1.5">
                          Phone
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-soft-gray pointer-events-none" />
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 (555) 123-4567"
                            autoComplete="tel"
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/50 focus:outline-none focus:border-gold/60 focus:bg-white/[0.06] transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-1.5">
                          Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-soft-gray pointer-events-none" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            autoComplete="email"
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/50 focus:outline-none focus:border-gold/60 focus:bg-white/[0.06] transition-all"
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray mb-1.5">
                          Notes <span className="text-soft-gray/60">(optional)</span>
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-soft-gray pointer-events-none" />
                          <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={3}
                            placeholder="Any preferences or requests for your barber?"
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-10 pr-4 py-3 text-base text-soft-white placeholder-soft-gray/50 focus:outline-none focus:border-gold/60 focus:bg-white/[0.06] transition-all resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Trust badge */}
                    <div className="mt-5 flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-4">
                      <ShieldCheck className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-soft-gray leading-relaxed">
                        Your booking is confirmed instantly. We'll send a
                        reminder the day before. Cancellations are free up to
                        24 hours in advance.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error */}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                >
                  {error}
                </motion.p>
              )}

              {/* Actions */}
              <div className="mt-7 sm:mt-8 flex items-center justify-between gap-3">
                <button
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-medium text-soft-white border border-white/10 hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Back</span>
                </button>
                {step < 3 ? (
                  <button
                    onClick={() =>
                      canNextFromStep(step) && setStep((s) => s + 1)
                    }
                    disabled={!canNextFromStep(step)}
                    className="inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 py-2.5 text-sm font-semibold text-matte-black disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-gold/20 transition-all active:scale-[0.98]"
                  >
                    Continue
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canNextFromStep(3) || submitting}
                    className="inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 py-2.5 text-sm font-semibold text-matte-black disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-gold/20 transition-all active:scale-[0.98]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Booking…
                      </>
                    ) : (
                      <>
                        Confirm Booking
                        <Check className="h-4 w-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary — hidden on mobile, replaced by a sticky pill at the bottom */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28 rounded-3xl glass-strong p-6">
              {/* Owner badge */}
              <div className="flex items-center gap-3 pb-5 mb-5 border-b border-white/5">
                <img
                  src={OWNER.photoUrl}
                  alt={OWNER.name}
                  className="h-11 w-11 rounded-2xl object-cover ring-2 ring-gold/30"
                />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gold">
                    Your barber
                  </p>
                  <p className="font-serif text-lg text-soft-white leading-tight">
                    {OWNER.name}
                  </p>
                </div>
              </div>

              <p className="text-xs uppercase tracking-widest text-gold mb-4">
                Your booking
              </p>
              <div className="space-y-4">
                <SummaryRow
                  icon={Scissors}
                  label="Service"
                  value={selectedService?.name || "—"}
                  sub={
                    selectedService
                      ? `$${selectedService.price} · ${selectedService.duration}m`
                      : ""
                  }
                />
                <SummaryRow
                  icon={Calendar}
                  label="Date"
                  value={
                    date
                      ? new Date(date + "T00:00:00").toLocaleDateString(
                          "en-US",
                          { weekday: "short", month: "short", day: "numeric" }
                        )
                      : "—"
                  }
                />
                <SummaryRow icon={Clock} label="Time" value={time || "—"} />
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-soft-gray">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl text-soft-white">
                    ${selectedService?.price ?? 0}
                  </span>
                </div>
                <p className="text-[10px] text-soft-gray mt-2 leading-relaxed">
                  Final price may vary by hair length and complexity. No charge
                  until service is complete.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile sticky summary bar */}
        <MobileSummary
          serviceName={selectedService?.name}
          servicePrice={selectedService?.price}
          date={date}
          time={time}
          step={step}
        />
      </div>
    </section>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: any;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gold flex-shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-widest text-soft-gray">
          {label}
        </p>
        <p className="text-sm font-medium text-soft-white truncate">
          {value}
        </p>
        {sub && <p className="text-xs text-soft-gray truncate">{sub}</p>}
      </div>
    </div>
  );
}

function MobileSummary({
  serviceName,
  servicePrice,
  date,
  time,
  step,
}: {
  serviceName?: string;
  servicePrice?: number;
  date?: string;
  time?: string;
  step: number;
}) {
  // Only show on mobile once a service is selected
  if (!serviceName) return null;

  let detail = "—";
  if (step === 1) detail = `${serviceName} · $${servicePrice}`;
  else if (step === 2 && date && time) {
    detail = `${new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })} · ${time}`;
  } else if (step === 2 && date) {
    detail = "Pick a time slot";
  } else if (step === 3) {
    detail = `Reviewing your details`;
  }

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      className="lg:hidden fixed bottom-4 left-4 right-4 z-30"
    >
      <div className="glass-strong rounded-2xl px-4 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gold-bg-gradient flex-shrink-0">
            <Sparkles className="h-4 w-4 text-matte-black" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray">
              Booking
            </p>
            <p className="text-sm text-soft-white font-medium truncate">
              {detail}
            </p>
          </div>
        </div>
        <p className="font-serif text-xl text-gold flex-shrink-0">
          ${servicePrice}
        </p>
      </div>
    </motion.div>
  );
}
