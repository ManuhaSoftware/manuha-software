import { useId, useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link } from 'react-router-dom';

type Status = 'idle' | 'loading' | 'success' | 'error';

const DEFAULT_MESSAGES: Record<Exclude<Status, 'error'>, string> = {
    idle: '',
    loading: 'Sending…',
    success: 'Almost done: check your inbox and confirm your email address.',
};

function WaitListForm() {
    const id = useId();
    const emailId = `${id}-email`;
    const consentId = `${id}-consent`;
    const [status, setStatus] = useState<Status>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (status === 'loading') {
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);
        const email = String(formData.get('email') ?? '').trim();
        const consent = formData.get('consent') === 'on';

        if (!consent) {
            setErrorMessage('Please tick the consent box to receive the confirmation email.');
            setStatus('error');
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        try {
            const res = await fetch('/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, consent }),
            });

            const data = (await res.json().catch(() => ({}))) as { error?: string };

            if (!res.ok) {
                setErrorMessage(data.error || 'Something went wrong. Please try again.');
                setStatus('error');
                return;
            }

            form.reset();
            setStatus('success');
        } catch {
            setErrorMessage('Something went wrong. Please try again.');
            setStatus('error');
        }
    }

    const liveMessage = status === 'error' ? errorMessage : DEFAULT_MESSAGES[status];

    return (
        <div className="mt-6 rounded-md border border-border bg-surface p-5">
            <form onSubmit={handleSubmit} className="flex max-w-sm flex-col gap-4" aria-busy={status === 'loading'}>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor={emailId}>Email address</label>
                    <input
                        id={emailId}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="rounded-md border border-border bg-bg px-3 py-2 text-text"
                    />
                </div>

                <div className="flex items-start gap-2">
                    <input
                        id={consentId}
                        name="consent"
                        type="checkbox"
                        defaultChecked={false}
                        required
                        className="mt-1.5"
                    />
                    <label htmlFor={consentId}>
                        I agree to receive a confirmation email and one launch email with the founding discount. I can unsubscribe at any time. See the <Link to="/privacy">Privacy Policy</Link>.
                    </label>
                </div>

                <button
                    type="submit"
                    aria-disabled={status === 'loading'}
                    className="cursor-pointer self-start rounded-md bg-cta px-5 py-2.5 font-semibold text-cta-text hover:bg-cta-hover aria-disabled:cursor-progress aria-disabled:opacity-60"
                >
                    {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
                </button>

                <div aria-live="polite" role={status === 'error' ? 'alert' : undefined} className="min-h-6">
                    {liveMessage}
                </div>
            </form>

            <p className="mt-3 mb-0 text-sm">
                <strong>$99 Founding launch price</strong> with code <code>FOUNDING50</code> (regular $199) for the first 15 buyers. No recurring emails. Unsubscribe anytime.
            </p>
        </div>
    );
}

export default WaitListForm;
