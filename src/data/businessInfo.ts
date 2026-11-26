export interface VerificationField<T> {
  value: T;
  status: 'verified' | 'pending-verification';
  note?: string;
}

export const BUSINESS_INFO = {
  name: 'Royal Oak Spa Thane',
  legalCategory: 'Spa, Massage and Wellness Centre',
  tagline: 'Legitimate therapeutic bodywork, quiet luxury, and restorative wellness in Thane West.',
  primaryAddress: {
    line1: 'Shop No. 1, Pride Park Commercial Complex',
    landmark: 'Near Church, Beside R Mall, Dhokali, Manpada',
    city: 'Thane',
    area: 'Thane West',
    state: 'Maharashtra',
    postalCode: '400607',
    country: 'India',
    formatted:
      'Shop No. 1, Pride Park Commercial Complex, Near Church, Beside R Mall, Dhokali, Manpada, Thane West, Thane, Maharashtra 400607',
  },
  hours: {
    daily: '10:00 AM – 11:00 PM',
    days: 'Monday to Sunday (Open All Days)',
    schemaHours: 'Mo-Su 10:00-23:00',
  },
  contact: {
    primaryPhone: '+91 73043 12365',
    primaryPhoneHref: 'tel:+917304312365',
    whatsappNumber: '+91 86556 35975',
    whatsappDigits: '918655635975',
    whatsappHref:
      'https://wa.me/918655635975?text=Hello%20Royal%20Oak%20Spa%20Thane%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20massage%20session.',
    email: 'royaloakspa.thane@gmail.com',
    secondaryEmail: 'royaloakspa.thane01@gmail.com',
  },
  maps: {
    googleMapsSearchUrl: 'https://maps.app.goo.gl/Y1UCvVwX9bHUw3de7',
    embedQuery:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.2231115493346!2d72.977234!3d19.229105799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b92288614ce1%3A0xda145167492e1a5e!2sRoyal%20Oak%20Spa%20Thane!5e0!3m2!1sen!2sin!4v1795701171375!5m2!1sen!2sin',
    coordinates: {
      latitude: 19.2291058,
      longitude: 72.977234,
      precisionNote:
        'Verified coordinates from official Royal Oak Spa Thane Google Business Profile.',
    },
  },
  verificationFields: {
    exactParkingCapacity: {
      value: 'Commercial complex visitor parking beside R Mall; subject to Pride Park society allocation.',
      status: 'pending-verification',
    } as VerificationField<string>,
    sessionDurations: {
      value: 'Standard 60-minute and extended 90-minute formats available upon front-desk confirmation.',
      status: 'pending-verification',
      note: 'Final session lengths and add-on combinations are confirmed directly at the reception desk during booking.',
    } as VerificationField<string>,
    verifiedReviews: {
      value: 'Published only after owner verification of Google Business Profile feedback.',
      status: 'pending-verification',
    } as VerificationField<string>,
    therapistCertifications: {
      value: 'Trained spa therapists following strict non-clinical wellness and hygiene SOPs.',
      status: 'pending-verification',
    } as VerificationField<string>,
  },
  professionalStandards: [
    {
      title: 'Strictly Non-Medical, Legitimate Wellness',
      detail:
        'All sessions at Royal Oak Spa Thane focus exclusively on relaxation, muscular tension relief, and restorative spa care. We do not provide medical diagnosis, physiotherapy, Ayurvedic Panchakarma, or any unverified clinical claims.',
    },
    {
      title: 'Zero-Tolerance Conduct & Privacy Charter',
      detail:
        'We operate as a respectful, licensed-style professional wellness space welcoming working professionals, executives, men, women, and couples. Complete privacy, proper draping protocols, and professional conduct are mandatory at all times.',
    },
    {
      title: 'Single-Use Linens & Room Sanitization',
      detail:
        'Every private suite is sanitized between appointments with fresh laundered cotton sheets, warm towels, clean shower enclosures, and temperature-controlled quiet ambience.',
    },
    {
      title: 'Transparent Enquiry & Consultation',
      detail:
        'Therapists discuss preferred pressure levels (light, medium, or firm), aroma sensitivities, and areas of muscular tightness prior to starting any treatment.',
    },
  ],
};
