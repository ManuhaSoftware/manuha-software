import { createHmac, timingSafeEqual } from 'node:crypto';

export interface WaitlistConsentMeta {
    email: string;
    consentAt: string;
    consentVersion: string;
}

interface WaitlistPayload extends WaitlistConsentMeta {
    exp: number;
}

function getSecret(): string {
    const secret = process.env.WAITLIST_SECRET;
    if (!secret) {
        throw new Error('Missing WAITLIST_SECRET environment variable');
    }
    return secret;
}

function sign(encodedPayload: string, secret: string): string {
    return createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

export function signWaitlistToken(
    email: string,
    expiresInHours = 24,
    consentVersion = 'waitlist-v1',
): string {
    const payload: WaitlistPayload = {
        email,
        consentAt: new Date().toISOString(),
        consentVersion,
        exp: Date.now() + expiresInHours * 60 * 60 * 1000,
    };
    const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const signature = sign(encoded, getSecret());
    return `${encoded}.${signature}`;
}

export function verifyWaitlistToken(token: string): WaitlistConsentMeta | null {
    if (typeof token !== 'string') return null;

    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encoded, signature] = parts;
    if (!encoded || !signature) return null;

    const expected = sign(encoded, getSecret());
    const sigBuf = Buffer.from(signature, 'utf8');
    const expBuf = Buffer.from(expected, 'utf8');

    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
        return null;
    }

    try {
        const payload = JSON.parse(
            Buffer.from(encoded, 'base64url').toString('utf8'),
        ) as Partial<WaitlistPayload>;

        if (
            typeof payload.email !== 'string' ||
            typeof payload.exp !== 'number' ||
            payload.exp <= Date.now()
        ) {
            return null;
        }

        return {
            email: payload.email,
            consentAt: typeof payload.consentAt === 'string' ? payload.consentAt : '',
            consentVersion:
                typeof payload.consentVersion === 'string' ? payload.consentVersion : 'waitlist-v1',
        };
    } catch {
        return null;
    }
}
