import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import { verifyWaitlistToken, type WaitlistConsentMeta } from './_token.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const body = typeof req.body === 'string' ? safeParseJson(req.body) : req.body;
    const token = typeof body?.token === 'string' ? body.token.trim() : '';

    if (!token) {
        return res.status(400).json({ error: 'Missing confirmation token.' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const segmentId = process.env.RESEND_SEGMENT_ID;
    if (!apiKey || !segmentId) {
        console.error('Missing RESEND_API_KEY or RESEND_SEGMENT_ID');
        return res.status(500).json({ error: 'Server configuration error.' });
    }

    let verified: WaitlistConsentMeta | null = null;
    try {
        verified = verifyWaitlistToken(token);
    } catch (err) {
        console.error('Token verification config error:', err);
        return res.status(500).json({ error: 'Server configuration error.' });
    }

    if (!verified) {
        return res.status(400).json({ error: 'This confirmation link is invalid or has expired.' });
    }

    const confirmedAt = new Date().toISOString();
    const consentProperties = {
        consent_at: verified.consentAt || confirmedAt,
        consent_version: verified.consentVersion,
        confirmed_at: confirmedAt,
        signup_source: 'manuha-core-waitlist',
    };

    try {
        const resend = new Resend(apiKey);
        const existing = await resend.contacts.get({ email: verified.email });

        if (existing.data) {
            if (existing.data.unsubscribed) {
                return res.status(200).json({ ok: true, alreadyUnsubscribed: true });
            }

            return res.status(200).json({ ok: true });
        }

        const { error } = await resend.contacts.create({
            email: verified.email,
            unsubscribed: false,
            segments: [{ id: segmentId }],
            properties: consentProperties,
        });

        if (error) {
            console.error('Resend contacts.create error:', error);
            return res.status(502).json({ error: 'Could not confirm your subscription.' });
        }

        return res.status(200).json({ ok: true });
    } catch (err) {
        console.error('Confirm error:', err);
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
