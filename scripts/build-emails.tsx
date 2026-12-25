import { mkdir, writeFile } from 'node:fs/promises';
import { render } from 'react-email';
import ConfirmWaitlistEmail, { CONFIRM_WAITLIST_SUBJECT, confirmWaitlistText } from '../emails/ConfirmWaitlistEmail.js';

const URL_TOKEN = '{{CONFIRM_URL}}';
const EXPIRES_IN_HOURS = 24;
const OUT_DIR = new URL('../api/_emails/', import.meta.url);

const props = { confirmUrl: URL_TOKEN, expiresInHours: EXPIRES_IN_HOURS };

const html = await render(<ConfirmWaitlistEmail {...props} />);
const text = confirmWaitlistText(props);

const source = [
    `export const SUBJECT = ${JSON.stringify(CONFIRM_WAITLIST_SUBJECT)};`,
    `export const URL_TOKEN = ${JSON.stringify(URL_TOKEN)};`,
    `export const EXPIRES_IN_HOURS = ${EXPIRES_IN_HOURS};`,
    `export const HTML = ${JSON.stringify(html)};`,
    `export const TEXT = ${JSON.stringify(text)};`,
    '',
].join('\n');

await mkdir(OUT_DIR, { recursive: true });
await writeFile(new URL('confirmWaitlist.generated.ts', OUT_DIR), source);

console.log('Wrote api/_emails/confirmWaitlist.generated.ts');