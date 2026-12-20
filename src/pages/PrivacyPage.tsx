function PrivacyPage() {
    return (
        <article className="prose-page max-w-[65ch] [--section-gap:1.75rem]">
            <header className="mb-8">
                <h1 className="text-[2rem]">Manuha Software - Privacy Policy</h1>

                <p className="text-sm text-muted">
                    Last updated: <time dateTime="2026-12">December 2026</time>
                </p>

                <p>
                    Manuha Software (Dominik Zalewa, Poland) respects your privacy. This Privacy Policy explains what personal data we collect when you visit{' '}<a href="https://manuhasoftware.com">manuhasoftware.com</a>, join our waitlist, or purchase the .NET 10 + React SaaS Starter Kit, and how we handle it under GDPR.
                </p>
            </header>

            <section aria-labelledby="data-controller">
                <h2 id="data-controller">1. Data Controller</h2>

                <p>
                    Manuha Software - Dominik Zalewa
                    <br />
                    Contact:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
            </section>

            <section aria-labelledby="data-collected">
                <h2 id="data-collected">2. What Data We Collect</h2>

                <ul>
                    <li>
                        <strong>Waitlist:</strong> Your email address when you sign up to be notified about the starter kit launch. Providing it is voluntary.
                    </li>
                    <li>
                        <strong>Purchases & Fulfillment:</strong> When you buy the starter kit through Polar.sh, Polar handles payment processing as our Merchant of Record. We receive the information needed to fulfill your order and maintain records (such as your name, email address, order details, and GitHub username for private repository access). This information is required to complete a purchase.
                    </li>
                    <li>
                        <strong>Support / Contact:</strong> Any information you voluntarily send us via email.
                    </li>
                    <li>
                        <strong>Technical Data:</strong> Standard server logs (such as IP address, browser type, and timestamp) processed by our hosting provider for security and reliability.
                    </li>
                </ul>
                <p>
                    This website does not use cookies or analytics tools, and we do not make decisions about you by automated means or profiling.
                </p>
            </section>

            <section aria-labelledby="how-we-use-data">
                <h2 id="how-we-use-data">3. Why We Use Your Data</h2>

                <ul>
                    <li>
                        <strong>Waitlist emails</strong> (launch notifications and the founding discount code): based on your consent, Art. 6(1)(a) GDPR. You give it by ticking an unticked checkbox and confirming your address through a confirmation email, and every email contains an unsubscribe link.
                    </li>
                    <li>
                        <strong>Repository access and product updates:</strong> necessary to perform our contract with you, Art. 6(1)(b) GDPR.
                    </li>
                    <li>
                        <strong>Support and licensing inquiries:</strong> necessary to take steps at your request or based on our legitimate interest in answering you, Art. 6(1)(b) and (f) GDPR.
                    </li>
                    <li>
                        <strong>Legal, tax, and accounting obligations:</strong> Art. 6(1)(c) GDPR.
                    </li>
                    <li>
                        <strong>Server logs for security and reliability:</strong> our legitimate interest in keeping the website secure and working, Art. 6(1)(f) GDPR.
                    </li>
                </ul>
                <p>
                    We do <strong>not</strong> sell, rent, or trade your personal data to third parties.
                </p>
            </section>

            <section aria-labelledby="third-party-services">
                <h2 id="third-party-services">4. Service Providers & International Transfers</h2>

                <p>
                    We rely on the following providers to operate the site and deliver the product:
                </p>
                <ul>
                    <li>
                        <strong>Polar.sh</strong> (checkout, Merchant of Record, invoicing, and automated access management)
                    </li>
                    <li>
                        <strong>GitHub</strong> (private repository hosting and access delivery)
                    </li>
                    <li>
                        <strong>Email Provider (Resend)</strong> (sending waitlist updates and transactional emails)
                    </li>
                    <li>
                        <strong>Vercel</strong> (website hosting and server logs)
                    </li>
                </ul>
                <p>
                    These providers process data according to their own privacy policies and security standards. Polar acts as an independent controller for payment, tax, and invoicing data.
                </p>
                <p>
                    Some of these providers are based in the United States, so your data may be processed outside the European Economic Area. Such transfers rely on the EU-US Data Privacy Framework or the European Commission&apos;s Standard Contractual Clauses, depending on the provider.
                </p>
            </section>

            <section aria-labelledby="data-retention">
                <h2 id="data-retention">5. Data Retention</h2>

                <ul>
                    <li>
                        <strong>Waitlist emails</strong> are kept until you unsubscribe or request deletion.
                    </li>
                    <li>
                        <strong>Customer & order records</strong> are kept for as long as needed to provide repository access and updates, and afterwards for the period required by Polish accounting and tax law (currently five years, counted from the end of the calendar year in which the obligation arose).
                    </li>
                    <li>
                        <strong>Support emails</strong> are kept until the inquiry is resolved, and then deleted unless we need them for legal reasons.
                    </li>
                    <li>
                        <strong>Server logs</strong> are kept by our hosting provider according to its standard retention periods.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="your-rights">
                <h2 id="your-rights">6. Your Rights (GDPR)</h2>

                <p>You have the right to:</p>
                <ul>
                    <li>Request access to the personal data we hold about you.</li>
                    <li>Request correction or deletion of your data.</li>
                    <li>Withdraw consent (e.g., unsubscribe from waitlist emails) at any time, without affecting the lawfulness of earlier processing.</li>
                    <li>Object to or restrict certain processing, and request data portability.</li>
                    <li>Lodge a complaint with your local data protection authority (in Poland: Urząd Ochrony Danych Osobowych - UODO).</li>
                </ul>
                <p>
                    To exercise any of these rights, email:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
            </section>
        </article>
    );
}

export default PrivacyPage;