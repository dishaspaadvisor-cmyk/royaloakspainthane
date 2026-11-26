import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BRANCHES } from '../../data/branches';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { SERVICES } from '../../data/services';

const TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:30 PM',
  '02:30 PM – 05:00 PM',
  '05:00 PM – 07:30 PM',
  '07:30 PM – 10:00 PM',
];

const GUEST_OPTIONS = [
  '1 Guest (Solo)',
  '2 Guests (Couple / Twin Suite)',
  '3 Guests',
  '4+ Guests',
];

export function ContactForm() {
  const [serverSuccess, setServerSuccess] = useState(null);
  const [serverError, setServerError] = useState(null);
  const todayISO = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      customerName: '',
      phone: '',
      email: '',
      serviceSlug: SERVICES[0].slug,
      preferredDate: todayISO,
      preferredTime: TIME_SLOTS[3],
      guestCount: GUEST_OPTIONS[0],
      notes: '',
    },
  });

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      const selectedServiceObj = SERVICES.find((s) => s.slug === values.serviceSlug);
      const primaryBranch = BRANCHES[0];
      const resolvedServiceName =
        values.serviceSlug === 'general-enquiry'
          ? 'General Spa & Timing Enquiry'
          : selectedServiceObj?.name || values.serviceSlug;

      const combinedNotes = [
        values.guestCount ? `Guests: ${values.guestCount}` : '',
        values.email ? `Email: ${values.email}` : '',
        values.notes?.trim() || '',
      ]
        .filter(Boolean)
        .join(' | ');

      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: values.customerName,
          phone: values.phone,
          email: values.email,
          guestCount: values.guestCount,
          serviceSlug: values.serviceSlug,
          serviceName: resolvedServiceName,
          branchSlug: primaryBranch.slug,
          branchName: primaryBranch.shortName,
          preferredDate: values.preferredDate,
          preferredTime: values.preferredTime,
          notes: combinedNotes,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setServerError(payload.error || 'Unable to send enquiry right now.');
        return;
      }

      const summaryText = encodeURIComponent(
        `Hello Royal Oak Spa Thane, I sent enquiry ${payload.referenceId} for ${resolvedServiceName} (${values.guestCount}) on ${values.preferredDate} (${values.preferredTime}). Name: ${values.customerName}, Phone: ${values.phone}.`
      );

      setServerSuccess({
        referenceId: payload.referenceId,
        message: payload.message,
        summaryText,
      });

      reset({
        customerName: '',
        phone: '',
        email: '',
        serviceSlug: SERVICES[0].slug,
        preferredDate: todayISO,
        preferredTime: TIME_SLOTS[3],
        guestCount: GUEST_OPTIONS[0],
        notes: '',
      });
    } catch {
      setServerError(
        `Network connection unavailable. Please call reception directly at ${BUSINESS_INFO.contact.primaryPhone}.`
      );
    }
  };

  if (serverSuccess) {
    return (
      <div
        role="status"
        className="border border-[#B58B46] bg-[#FAF8F4] p-6 text-[#17120E] sm:p-8 dark:bg-[#1E1813] dark:text-[#F7F3EC]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B58B46]" aria-hidden="true" />
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46] tabular-nums">
              Enquiry Reference · {serverSuccess.referenceId}
            </p>
            <h3 className="font-display text-2xl font-semibold">
              Enquiry Sent Successfully
            </h3>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              {serverSuccess.message}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${BUSINESS_INFO.contact.whatsappDigits}?text=${serverSuccess.summaryText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Summary on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setServerSuccess(null)}
                className="border border-[#17120E]/20 px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/25"
              >
                Send Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 border border-[#17120E]/15 bg-[#FAF8F4] p-6 sm:p-8 dark:border-[#F7F3EC]/15 dark:bg-[#1E1813]"
    >
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
          Enquiry &amp; Availability Form
        </p>
        <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
          Send an Enquiry
        </h2>
        <p className="text-xs leading-relaxed text-[#17120E]/70 dark:text-[#F7F3EC]/70">
          Share your preferred treatment, date, and guest count. Our Pride Park reception desk confirms open room slots directly.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[#B58B46] bg-[#17120E] p-3.5 text-sm text-[#F7F3EC]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register('customerName', {
              required: 'Please enter your full name.',
              minLength: { value: 2, message: 'Name must be at least 2 characters.' },
            })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">
              Error: {errors.customerName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Mobile Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            {...register('phone', {
              required: 'Please enter a valid mobile number.',
              validate: (val) =>
                val.replace(/[^\d]/g, '').length >= 10 ||
                'Enter a valid 10-digit mobile number.',
            })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">
              Error: {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Email Address <span className="font-normal text-[#17120E]/55 dark:text-[#F7F3EC]/55">(optional)</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register('email', {
              validate: (val) =>
                !val.trim() ||
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ||
                'Enter a valid email address.',
            })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">
              Error: {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-service" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Select Service *
          </label>
          <select
            id="contact-service"
            {...register('serviceSlug', { required: 'Please select a service.' })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            <option value="general-enquiry">General Spa &amp; Timing Enquiry</option>
            {SERVICES.map((service) => (
              <option key={service.id} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="contact-date" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Preferred Date *
          </label>
          <input
            id="contact-date"
            type="date"
            min={todayISO}
            {...register('preferredDate', { required: 'Select a preferred date.' })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">
              Error: {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-time" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Preferred Time *
          </label>
          <select
            id="contact-time"
            {...register('preferredTime', { required: 'Select a preferred time.' })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-guests" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Number of Guests *
          </label>
          <select
            id="contact-guests"
            {...register('guestCount', { required: true })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            {GUEST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={3}
          placeholder="Ask about first-visit offer availability, couple suite scheduling, pressure preferences, or directions."
          {...register('notes')}
          className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center bg-[#B58B46] px-6 py-3.5 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] sm:w-auto"
      >
        {isSubmitting ? 'Sending Enquiry…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
