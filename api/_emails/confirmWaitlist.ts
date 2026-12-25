import { EXPIRES_IN_HOURS, HTML, SUBJECT, TEXT, URL_TOKEN } from './confirmWaitlist.generated.js';

export { EXPIRES_IN_HOURS };

function escapeHtml(value: string) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#x27;');
}

function fill(template: string, value: string) {
    return template.replaceAll(URL_TOKEN, function () {
        return value;
    });
}

export function buildConfirmWaitlistEmail(confirmUrl: string) {
    return {
        subject: SUBJECT,
        html: fill(HTML, escapeHtml(confirmUrl)),
        text: fill(TEXT, confirmUrl),
    };
}