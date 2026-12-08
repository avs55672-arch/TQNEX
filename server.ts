import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiryRecord {
  referenceId: string;
  fullName: string;
  businessEmail: string;
  companyName: string;
  service: 'Marketing' | 'Web Development';
  projectDescription: string;
  submittedAt: string;
  forwarded: boolean;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function persistInquiry(record: InquiryRecord): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const resolved = path.resolve(INQUIRIES_FILE);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  let existing: InquiryRecord[] = [];
  if (fs.existsSync(resolved)) {
    try {
      const raw = fs.readFileSync(resolved, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(resolved, JSON.stringify(existing, null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', recipient: 'info@taqnex.com' });
  });

  app.post('/api/inquiries', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const businessEmail = typeof body.businessEmail === 'string' ? body.businessEmail.trim() : '';
    const companyName = typeof body.companyName === 'string' ? body.companyName.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const projectDescription =
      typeof body.projectDescription === 'string' ? body.projectDescription.trim() : '';

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = 'Please enter your full name (2–120 characters).';
    }
    if (!isValidEmail(businessEmail) || businessEmail.length > 160) {
      fieldErrors.businessEmail = 'Please provide a valid business email address.';
    }
    if (companyName.length < 2 || companyName.length > 140) {
      fieldErrors.companyName = 'Please enter your company or organization name.';
    }
    if (service !== 'Marketing' && service !== 'Web Development') {
      fieldErrors.service = 'Please select either Marketing or Web Development.';
    }
    if (projectDescription.length < 15 || projectDescription.length > 4000) {
      fieldErrors.projectDescription =
        'Please share at least 15 characters describing your project scope and goals.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `TQX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    let forwarded = false;
    const webhookUrl = (process.env.INQUIRY_WEBHOOK_URL || '').trim();
    if (webhookUrl && isSafeHttpsUrl(webhookUrl)) {
      try {
        const forwardRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceId,
            fullName,
            businessEmail,
            companyName,
            service,
            projectDescription,
            submittedAt,
            recipient: 'info@taqnex.com',
          }),
          signal: AbortSignal.timeout(5000),
        });
        forwarded = forwardRes.ok;
      } catch {
        forwarded = false;
      }
    }

    try {
      persistInquiry({
        referenceId,
        fullName,
        businessEmail,
        companyName,
        service: service as 'Marketing' | 'Web Development',
        projectDescription,
        submittedAt,
        forwarded,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to record your inquiry at this moment. Please email info@taqnex.com directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      recipient: 'info@taqnex.com',
      message:
        'Your project inquiry has been logged for review by the Taqnex team. You will receive a response at your business email address.',
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Taqnex web server listening on http://localhost:${PORT}`);
  });
}

startServer();
