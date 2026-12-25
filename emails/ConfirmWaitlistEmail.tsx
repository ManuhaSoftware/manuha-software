import type { CSSProperties } from 'react';
import { Body, Button, Container, Head, Heading, Hr, Html, Img, Link, Preview, Section, Text } from 'react-email';

export type ConfirmWaitlistEmailProps = {
    confirmUrl: string;
    expiresInHours?: number;
};

const SITE_URL = 'https://manuhasoftware.com';
const PRIVACY_URL = `${SITE_URL}/privacy`;
const CONTACT_EMAIL = 'dominik.zalewa@manuhasoftware.com';
const LOGO_URL = `${SITE_URL}/logo-email.png`;
const LOGO_DARK_URL = null as string | null;
const LOGO_WIDTH = 160;

export const CONFIRM_WAITLIST_SUBJECT = 'Confirm your email for the Manuha Core waitlist';

const FONT = 'Verdana, Geneva, Tahoma, sans-serif';

const LIGHT = {
    bg: '#FFF7F8',
    surface: '#fce8ed',
    border: '#E9B8C5',
    text: '#351C26',
    muted: '#795461',
    accent: '#B91F50',
    buttonText: '#FFFFFF',
};

const DARK = {
    bg: '#0c0c0c',
    surface: '#231C20',
    border: '#59414B',
    text: '#F9EDF1',
    muted: '#C4AAB4',
    accent: '#ff919e',
    buttonText: '#351C26',
};

const DARK_CSS = `
@media (prefers-color-scheme: dark) {
    .em-bg { background-color: ${DARK.bg} !important; }
    .em-card { background-color: ${DARK.surface} !important; border-color: ${DARK.border} !important; }
    .em-rule { border-color: ${DARK.border} !important; }
    .em-text { color: ${DARK.text} !important; }
    .em-muted { color: ${DARK.muted} !important; }
    .em-link { color: ${DARK.accent} !important; }
    .em-button { background-color: ${DARK.accent} !important; color: ${DARK.buttonText} !important; }
    ${LOGO_DARK_URL ? '.logo-light { display: none !important; } .logo-dark { display: block !important; }' : ''}
}
`;

const styles = {
    body: { margin: 0, padding: '32px 16px', backgroundColor: LIGHT.bg, fontFamily: FONT },
    container: { maxWidth: '560px', margin: '0 auto' },
    logoSection: { paddingBottom: '24px' },
    logo: { display: 'block', height: 'auto' },
    logoDark: { display: 'none', height: 'auto' },
    card: { backgroundColor: LIGHT.surface, border: `1px solid ${LIGHT.border}`, borderRadius: '12px', padding: '32px' },
    heading: { margin: '0 0 16px', fontSize: '24px', lineHeight: '1.25', fontWeight: 700, color: LIGHT.text },
    text: { margin: '0 0 16px', fontSize: '16px', lineHeight: '1.6', color: LIGHT.text },
    buttonSection: { margin: '24px 0' },
    button: { display: 'inline-block', backgroundColor: LIGHT.accent, color: LIGHT.buttonText, padding: '14px 28px', borderRadius: '8px', fontSize: '16px', fontWeight: 700, textDecoration: 'none' },
    small: { margin: '0 0 12px', fontSize: '14px', lineHeight: '1.6', color: LIGHT.muted },
    url: { wordBreak: 'break-all' },
    rule: { border: 'none', borderTop: `1px solid ${LIGHT.border}`, margin: '24px 0' },
    footer: { margin: '0 0 8px', fontSize: '13px', lineHeight: '1.6', color: LIGHT.muted },
    link: { color: LIGHT.accent, textDecoration: 'underline' },
} satisfies Record<string, CSSProperties>;

function formatExpiry(hours: number) {
    return `This link expires in ${hours} ${hours === 1 ? 'hour' : 'hours'}.`;
}

export function confirmWaitlistText({ confirmUrl, expiresInHours }: ConfirmWaitlistEmailProps) {
    const lines = [
        'Confirm your email',
        '',
        'You asked to join the Manuha Core waitlist (a .NET 10 + React SaaS starter kit). Confirm your email address to finish signing up:',
        '',
        confirmUrl,
        '',
    ];

    if (expiresInHours) {
        lines.push(formatExpiry(expiresInHours), '');
    }

    lines.push(
        'After you confirm, you will get one email when Manuha Core launches, with the founding discount code.',
        '',
        'If you did not sign up, you can safely ignore this email. You will not be added to the waitlist.',
        '',
        '--',
        'Manuha Software (Dominik Zalewa, Poland)',
        CONTACT_EMAIL,
        `Privacy Policy: ${PRIVACY_URL}`,
    );

    return lines.join('\n');
}

function ConfirmWaitlistEmail({ confirmUrl, expiresInHours }: ConfirmWaitlistEmailProps) {
    return (
        <Html lang="en" dir="ltr">
            <Head>
                <meta name="color-scheme" content="light dark" />
                <meta name="supported-color-schemes" content="light dark" />
                <style>{DARK_CSS}</style>
            </Head>
            <Preview>Confirm your email to join the Manuha Core waitlist.</Preview>
            <Body className="em-bg" style={styles.body}>
                <Container style={styles.container}>
                    <Section style={styles.logoSection}>
                        <Img className="logo-light" src={LOGO_URL} alt="Manuha Software" width={LOGO_WIDTH} style={styles.logo} />
                        {LOGO_DARK_URL && <Img className="logo-dark" src={LOGO_DARK_URL} alt="Manuha Software" width={LOGO_WIDTH} style={styles.logoDark} />}
                    </Section>

                    <Section className="em-card" style={styles.card}>
                        <Heading as="h1" className="em-text" style={styles.heading}>Confirm your email</Heading>
                        <Text className="em-text" style={styles.text}>
                            You asked to join the Manuha Core waitlist, our .NET 10 + React SaaS starter kit. Confirm your email address to finish signing up.
                        </Text>
                        <Text className="em-text" style={styles.text}>
                            After you confirm, you will get one email when Manuha Core launches, with the founding discount code.
                        </Text>

                        <Section style={styles.buttonSection}>
                            <Button href={confirmUrl} className="em-button" style={styles.button}>Confirm email</Button>
                        </Section>

                        {expiresInHours && <Text className="em-muted" style={styles.small}>{formatExpiry(expiresInHours)}</Text>}

                        <Hr className="em-rule" style={styles.rule} />

                        <Text className="em-muted" style={styles.small}>Button not working? Copy and paste this link into your browser:</Text>
                        <Text className="em-muted" style={{ ...styles.small, ...styles.url }}>
                            <Link href={confirmUrl} className="em-link" style={styles.link}>{confirmUrl}</Link>
                        </Text>
                        <Text className="em-muted" style={styles.small}>
                            If you did not sign up, you can safely ignore this email. You will not be added to the waitlist.
                        </Text>
                    </Section>

                    <Section style={{ paddingTop: '24px' }}>
                        <Text className="em-muted" style={styles.footer}>
                            You received this email because this address was entered on manuhasoftware.com to join the Manuha Core waitlist.
                        </Text>
                        <Text className="em-muted" style={styles.footer}>
                            Manuha Software (Dominik Zalewa, Poland) &middot; <Link href={`mailto:${CONTACT_EMAIL}`} className="em-link" style={styles.link}>{CONTACT_EMAIL}</Link> &middot; <Link href={PRIVACY_URL} className="em-link" style={styles.link}>Privacy Policy</Link>
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

ConfirmWaitlistEmail.PreviewProps = {
    confirmUrl: `${SITE_URL}/api/confirm?token=preview-token`,
    expiresInHours: 24,
} satisfies ConfirmWaitlistEmailProps;

export default ConfirmWaitlistEmail;