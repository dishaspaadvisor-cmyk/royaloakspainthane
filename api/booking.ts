const DEFAULT_SHEETDB_URL = 'https://sheetdb.io/api/v1/mi65rte1wo7fs';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sheetDbUrl = process.env.SHEETDB_API_URL || DEFAULT_SHEETDB_URL;

  const {
    customerName = '',
    phone = '',
    email = '',
    guestCount = '',
    serviceName = '',
    serviceSlug = '',
    branchName = '',
    branchSlug = '',
    preferredDate = '',
    preferredTime = '',
    notes = '',
  } = req.body || {};

  const trimmedName = String(customerName).trim();
  const cleanedPhone = String(phone).replace(/[^\d+]/g, '');
  const trimmedEmail = String(email).trim().slice(0, 120);
  const trimmedGuests = String(guestCount).trim().slice(0, 40);

  if (trimmedName.length < 2) {
    return res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
  }
  if (cleanedPhone.length < 10) {
    return res.status(400).json({ error: 'Please provide a valid 10-digit Indian phone or WhatsApp number.' });
  }
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (!serviceSlug || !preferredDate || !preferredTime) {
    return res.status(400).json({ error: 'Please choose a treatment, preferred date, and time window.' });
  }

  const referenceId = `RO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const resolvedService = String(serviceName || serviceSlug).trim();
  const resolvedBranch = String(branchName || branchSlug || 'Pride Park, Manpada, Thane West').trim();
  const trimmedNotes = String(notes).trim().slice(0, 500);
  const createdAt = new Date().toISOString();

  const sheetRow = {
    referenceId,
    reference_id: referenceId,
    customerName: trimmedName,
    customer_name: trimmedName,
    name: trimmedName,
    Name: trimmedName,
    phone: cleanedPhone,
    Phone: cleanedPhone,
    email: trimmedEmail,
    Email: trimmedEmail,
    guestCount: trimmedGuests,
    guests: trimmedGuests,
    Guests: trimmedGuests,
    service: resolvedService,
    Service: resolvedService,
    serviceName: resolvedService,
    serviceSlug: String(serviceSlug),
    branch: resolvedBranch,
    Branch: resolvedBranch,
    branchSlug: String(branchSlug || 'pride-park-thane-west'),
    preferredDate: String(preferredDate),
    preferred_date: String(preferredDate),
    date: String(preferredDate),
    Date: String(preferredDate),
    preferredTime: String(preferredTime),
    preferred_time: String(preferredTime),
    time: String(preferredTime),
    Time: String(preferredTime),
    notes: trimmedNotes,
    Notes: trimmedNotes,
    message: trimmedNotes,
    Message: trimmedNotes,
    source: 'royaloakspathane.com',
    createdAt,
    created_at: createdAt,
    timestamp: createdAt,
  };

  try {
    const sheetResponse = await fetch(sheetDbUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ data: [sheetRow] }),
      signal: AbortSignal.timeout(8000),
    });

    if (!sheetResponse.ok) {
      return res.status(502).json({
        error:
          'Unable to save booking enquiry to Google Sheets right now. Please try again or reach reception directly on +91 73043 12365 or WhatsApp.',
      });
    }

    return res.status(201).json({
      success: true,
      referenceId,
      syncedToSheetDb: true,
      message:
        'Appointment request saved to our reception register. Our team will confirm room availability by call or WhatsApp.',
    });
  } catch {
    return res.status(502).json({
      error:
        'Could not reach booking spreadsheet service. Please call reception directly on +91 73043 12365 or message WhatsApp.',
    });
  }
}
