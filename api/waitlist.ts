import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import { buildConfirmWaitlistEmail, EXPIRES_IN_HOURS } from './_emails/confirmWaitlist.js';
import { signWaitlistToken } from './_token.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FROM_ADDRESS = 'Manuha Software <no-reply@manuhasoftware.com>';
const FALLBACK_SITE_URL = 'https://manuhasoftware.com';

function resolveBaseUrl(): string {
    if (process.env.VERCEL_ENV === 'production') {
        return (process.env.SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, '');
    }
    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
    }
    return (process.env.SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const body = typeof req.body === 'string' ? safeParseJson(req.body) : req.body;
    const rawEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const consent = body?.consent === true;

    if (!consent) {
        return res.status(400).json({ error: 'Consent is required.' });
    }

    if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        console.error('Missing RESEND_API_KEY');
        return res.status(500).json({ error: 'Server configuration error.' });
    }

    try {
        const token = signWaitlistToken(rawEmail, EXPIRES_IN_HOURS);
        const baseUrl = resolveBaseUrl();
        const confirmUrl = `${baseUrl}/confirm?token=${encodeURIComponent(token)}`;

        const { subject, html, text } = buildConfirmWaitlistEmail(confirmUrl);

        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
            from: FROM_ADDRESS,
            to: rawEmail,
            subject,
            html,
            text,
        });

        if (error) {
            console.error('Resend send error:', error);
            return res.status(502).json({ error: 'Could not send confirmation email.' });
        }

        return res.status(200).json({ ok: true });
    } catch (err) {
        console.error('Waitlist error:', err);
        return res.status(500).json({ error: 'Unexpected server error.' });
    }
}

function safeParseJson(raw: string): Record<string, unknown> | null {
    try {
        return JSON.parse(raw) as Record<string, unknown>;
    } catch {
        return null;
    }
}
