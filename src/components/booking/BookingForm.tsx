import { AlertCircle, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BRANCHES } from '../../data/branches';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { SERVICES } from '../../data/services';

interface BookingFormValues {
  customerName: string;
  phone: string;
  serviceSlug: string;
  branchSlug: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

const TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:30 PM',
  '02:30 PM – 05:00 PM',
  '05:00 PM – 07:30 PM',
  '07:30 PM – 10:00 PM',
];

export function BookingForm({ defaultServiceSlug }: { defaultServiceSlug?: string }) {
  const [serverSuccess, setServerSuccess] = useState<{
    referenceId: string;
    message: string;
    summaryText: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const todayISO = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    defaultValues: {
      customerName: '',
      phone: '',
      serviceSlug: defaultServiceSlug || SERVICES[0].slug,
      branchSlug: BRANCHES[0].slug,
      preferredDate: todayISO,
      preferredTime: TIME_SLOTS[3],
      notes: '',
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    setServerError(null);
    try {
      const selectedServiceObj = SERVICES.find((s) => s.slug === values.serviceSlug);
      const selectedBranchObj = BRANCHES.find((b) => b.slug === values.branchSlug);

      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          serviceName: selectedServiceObj?.name || values.serviceSlug,
          branchName: selectedBranchObj?.shortName || values.branchSlug,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setServerError(payload.error || 'Unable to submit booking request right now.');
        return;
      }

      const selectedService = selectedServiceObj?.name || values.serviceSlug;
      const summaryText = encodeURIComponent(
        `Hello Royal Oak Spa Thane, I submitted booking request ${payload.referenceId} for ${selectedService} on ${values.preferredDate} (${values.preferredTime}). Name: ${values.customerName}, Phone: ${values.phone}.`
      );

      setServerSuccess({
        referenceId: payload.referenceId,
        message: payload.message,
        summaryText,
      });
      reset({
        customerName: '',
        phone: '',
        serviceSlug: defaultServiceSlug || SERVICES[0].slug,
        branchSlug: BRANCHES[0].slug,
        preferredDate: todayISO,
        preferredTime: TIME_SLOTS[3],
        notes: '',
      });
    } catch {
      setServerError('Network connection unavailable. Please call reception directly at +91 73043 12365.');
    }
  };

  if (serverSuccess) {
    return (
      <div
        role="status"
        className="border border-[#B58B46] bg-[#F7F3EC] p-6 text-[#17120E] dark:bg-[#1E1813] dark:text-[#F7F3EC] sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B58B46]" aria-hidden="true" />
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46] tabular-nums">
              Request Reference · {serverSuccess.referenceId}
            </p>
            <h3 className="font-display text-2xl font-semibold">Appointment Request Received</h3>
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
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 border border-[#17120E]/15 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/15 dark:bg-[#1E1813] sm:p-8"
    >
      <div className="space-y-1">
        <h3 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
          Request an Appointment
        </h3>
        <p className="text-xs text-[#17120E]/70 dark:text-[#F7F3EC]/70">
          Open daily 10:00 AM – 11:00 PM · Reception confirms exact room availability and duration directly.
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
          <label htmlFor="booking-name" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Full Name
          </label>
          <input
            id="booking-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register('customerName', {
              required: 'Please enter your name.',
              minLength: { value: 2, message: 'Name must be at least 2 characters.' },
            })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">Error: {errors.customerName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Phone / WhatsApp Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            {...register('phone', {
              required: 'Please provide a contact number.',
              validate: (val) =>
                val.replace(/[^\d]/g, '').length >= 10 || 'Enter a valid 10-digit phone number.',
            })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">Error: {errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-service" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Preferred Treatment
          </label>
          <select
            id="booking-service"
            {...register('serviceSlug', { required: true })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            {SERVICES.map((service) => (
              <option key={service.id} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-branch" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Branch Location
          </label>
          <select
            id="booking-branch"
            {...register('branchSlug', { required: true })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            {BRANCHES.map((branch) => (
              <option key={branch.id} value={branch.slug}>
                {branch.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-date" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Preferred Date
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayISO}
            {...register('preferredDate', { required: 'Select a preferred date.' })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-[#B58B46]">Error: {errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-time" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Preferred Time Window
          </label>
          <select
            id="booking-time"
            {...register('preferredTime', { required: true })}
            className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] tabular-nums focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-semibold text-[#17120E] dark:text-[#F7F3EC]">
          Optional Notes (Pressure Preference or Questions)
        </label>
        <textarea
          id="booking-notes"
          rows={3}
          placeholder="Example: Prefer medium-firm shoulder pressure, or enquiring for couple suite availability."
          {...register('notes')}
          className="w-full border border-[#17120E]/20 bg-[#F7F3EC] px-3.5 py-2.5 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/20 dark:bg-[#17120E] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46]"
        >
          {isSubmitting ? 'Submitting Request…' : 'Submit Booking Request'}
        </button>

        <a
          href={BUSINESS_INFO.contact.primaryPhoneHref}
          className="inline-flex items-center gap-2 border border-[#17120E]/20 px-4 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/20 dark:text-[#F7F3EC]"
        >
          <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
          <span className="tabular-nums">Call {BUSINESS_INFO.contact.primaryPhone}</span>
        </a>
      </div>
    </form>
  );
}
