import { useId, useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link } from 'react-router-dom';

type Status = 'idle' | 'loading' | 'success' | 'error';

const MESSAGES: Record<Status, string> = {
    idle: '',
    loading: 'Sending…',
    success: 'Almost done: check your inbox and confirm your email address.',
    error: 'Something went wrong. Please try again.',
};

function fakeSubscribe(email: string) {
    return new Promise<void>(function (resolve, reject) {
        setTimeout(function () {
            if (email.toLowerCase().includes('fail')) {
                reject(new Error('Fake failure'));
            } else {
                resolve();
            }
        }, 1200);
    });
}

function WaitListForm() {
    const id = useId();
    const emailId = `${id}-email`;
    const consentId = `${id}-consent`;
    const [status, setStatus] = useState<Status>('idle');

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (status === 'loading') {
            return;
        }

        const form = event.currentTarget;
        const email = String(new FormData(form).get('email') ?? '');

        setStatus('loading');

        try {
            await fakeSubscribe(email);
            form.reset();
            setStatus('success');
        } catch {
            setStatus('error');
        }
    }

    return (
        <div className="mt-6 rounded-md border border-border bg-surface p-5">
            <form onSubmit={handleSubmit} className="flex max-w-sm flex-col gap-4" aria-busy={status === 'loading'}>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor={emailId}>Email address</label>
                    <input id={emailId} name="email" type="email" autoComplete="email" required className="rounded-md border border-border bg-bg px-3 py-2 text-text" />
                </div>

                <div className="flex items-start gap-2">
                    <input id={consentId} name="consent" type="checkbox" required className="mt-1.5" />
                    <label htmlFor={consentId}>
                        I agree to receive a confirmation email and one launch email with the founding discount. I can unsubscribe at any time. See the <Link to="/privacy">Privacy Policy</Link>.
                    </label>
                </div>

                <button type="submit" aria-disabled={status === 'loading'} className="cursor-pointer self-start rounded-md bg-cta px-5 py-2.5 font-semibold text-cta-text hover:bg-cta-hover aria-disabled:cursor-progress aria-disabled:opacity-60">
                    {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
                </button>

                <div aria-live="polite" className="min-h-6">{MESSAGES[status]}</div>
            </form>

            <p className="mt-3 mb-0 text-sm">
                <strong>$99 Founding launch price</strong> with code <code>FOUNDING50</code> (regular $199) for the first 15 buyers. No recurring emails. Unsubscribe anytime.
            </p>
        </div>
    );
}

export default WaitListForm;
