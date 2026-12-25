import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

type ConfirmState = 'idle' | 'submitting' | 'confirmed' | 'error';

export default function ConfirmPage() {
    const [searchParams] = useSearchParams();
    const token = (searchParams.get('token') ?? '').trim();

    const [status, setStatus] = useState<ConfirmState>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    async function handleConfirm() {
        if (!token || status === 'submitting') {
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        try {
            const res = await fetch('/api/confirm', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token }),
            });

            const data = (await res.json().catch(() => ({}))) as { error?: string };

            if (!res.ok) {
                setStatus('error');
                setErrorMessage(data.error || 'This confirmation link is invalid or has expired.');
                return;
            }

            setStatus('confirmed');
        } catch {
            setStatus('error');
            setErrorMessage('Network error while confirming your email. Please try again.');
        }
    }

    if (!token) {
        return (
            <section className="mx-auto max-w-lg px-4 py-16">
                <div className="rounded-md border border-border bg-surface p-6">
                    <h1 className="text-2xl font-semibold">Invalid confirmation link</h1>
                    <p className="mt-3 text-sm opacity-90">
                        No confirmation token was found in this URL. Please open the latest link from your inbox.
                    </p>
                    <div className="mt-6">
                        <Link
                            to="/"
                            className="inline-block rounded-md bg-cta px-5 py-2.5 font-semibold text-cta-text hover:bg-cta-hover"
                        >
                            Back to home
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    if (status === 'confirmed') {
        return (
            <section className="mx-auto max-w-lg px-4 py-16">
                <div className="rounded-md border border-border bg-surface p-6">
                    <h1 className="text-2xl font-semibold">You're on the list</h1>
                    <p className="mt-3 text-sm opacity-90">
                        Your email is confirmed for the Manuha Core waitlist. You'll receive one launch email with the founding discount code when it's ready.
                    </p>
                    <div className="mt-6">
                        <Link
                            to="/"
                            className="inline-block rounded-md bg-cta px-5 py-2.5 font-semibold text-cta-text hover:bg-cta-hover"
                        >
                            Back to home
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-lg px-4 py-16">
            <div className="rounded-md border border-border bg-surface p-6">
                <h1 className="text-2xl font-semibold">Confirm your email</h1>
                <p className="mt-3 text-sm opacity-90">
                    Click below to finish joining the Manuha Core waitlist. Nothing is confirmed until you submit this step.
                </p>

                {status === 'error' && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                        {errorMessage}
                    </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                        type="button"
                        onClick={handleConfirm}
                        aria-disabled={status === 'submitting'}
                        className="cursor-pointer rounded-md bg-cta px-5 py-2.5 font-semibold text-cta-text hover:bg-cta-hover aria-disabled:cursor-progress aria-disabled:opacity-60"
                    >
                        {status === 'submitting' ? 'Confirming…' : 'Confirm my email'}
                    </button>

                    <Link to="/privacy" className="text-sm underline">
                        Privacy Policy
                    </Link>
                </div>
            </div>
        </section>
    );
}
