import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_SHEETDB_URL = 'https://sheetdb.io/api/v1/mi65rte1wo7fs';

const LEGACY_REDIRECT_MAP: Record<string, string> = {
  '/about-us': '/about',
  '/treatments': '/services',
  '/swedish-massage': '/services/swedish-massage-thane',
  '/deep-tissue': '/services/deep-tissue-massage-thane',
  '/deep-tissue-massage': '/services/deep-tissue-massage-thane',
  '/thai-massage': '/services/traditional-thai-massage-thane',
  '/balinese-massage': '/services/balinese-massage-thane',
  '/aromatherapy': '/services/french-aromatherapy-massage-thane',
  '/four-hand-massage': '/services/luxury-four-hand-massage-thane',
  '/book-now': '/booking',
  '/contact-us': '/contact',
};

interface BookingEnquiryRecord {
  referenceId: string;
  customerName: string;
  phone: string;
  serviceName: string;
  serviceSlug: string;
  branchName: string;
  branchSlug: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  createdAt: string;
  syncedToSheetDb: boolean;
}

const bookingEnquiries: BookingEnquiryRecord[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const sheetDbUrl = process.env.SHEETDB_API_URL || DEFAULT_SHEETDB_URL;

  app.use(express.json({ limit: '64kb' }));

  // 301 legacy path redirects (preserving deep links during .in/.co.in -> .com consolidation)
  app.use((req, res, next) => {
    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const redirectTarget = LEGACY_REDIRECT_MAP[cleanPath];
    if (redirectTarget) {
      return res.redirect(301, redirectTarget);
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'Royal Oak Spa Thane', timestamp: new Date().toISOString() });
  });

  app.post('/api/booking', async (req, res) => {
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

    let syncedToSheetDb = false;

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
        const errText = await sheetResponse.text().catch(() => '');
        console.error('SheetDB insert failed:', sheetResponse.status, errText);
        return res.status(502).json({
          error:
            'Unable to save booking enquiry to Google Sheets right now. Please try again or reach reception directly on +91 73043 12365 or WhatsApp.',
        });
      }

      syncedToSheetDb = true;
    } catch (err) {
      console.error('SheetDB network error:', err);
      return res.status(502).json({
        error:
          'Could not reach booking spreadsheet service. Please call reception directly on +91 73043 12365 or message WhatsApp.',
      });
    }

    const record: BookingEnquiryRecord = {
      referenceId,
      customerName: trimmedName,
      phone: cleanedPhone,
      serviceName: resolvedService,
      serviceSlug: String(serviceSlug),
      branchName: resolvedBranch,
      branchSlug: String(branchSlug || 'pride-park-thane-west'),
      preferredDate: String(preferredDate),
      preferredTime: String(preferredTime),
      notes: trimmedNotes,
      createdAt,
      syncedToSheetDb,
    };

    bookingEnquiries.push(record);
    if (bookingEnquiries.length > 200) {
      bookingEnquiries.shift();
    }

    return res.status(201).json({
      success: true,
      referenceId,
      syncedToSheetDb,
      message:
        'Appointment request saved to our reception register. Our team will confirm room availability by call or WhatsApp.',
      enquiry: record,
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Royal Oak Spa Thane server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
