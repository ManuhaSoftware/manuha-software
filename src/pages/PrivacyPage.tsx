
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function PrivacyPage() {
    const pageRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const controllerRef = useRef<HTMLElement>(null);
    const collectedRef = useRef<HTMLElement>(null);
    const usageRef = useRef<HTMLElement>(null);
    const providersRef = useRef<HTMLElement>(null);
    const retentionRef = useRef<HTMLElement>(null);
    const rightsRef = useRef<HTMLElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useGSAP(
        () => {
            if (reducedMotion) return;

            const blocks: Array<{ target: HTMLElement | null; start: string }> = [
                { target: headerRef.current, start: 'top bottom' },
                { target: controllerRef.current, start: 'center bottom' },
                { target: collectedRef.current, start: 'center bottom' },
                { target: usageRef.current, start: 'center bottom' },
                { target: providersRef.current, start: 'center bottom' },
                { target: retentionRef.current, start: 'center bottom' },
                { target: rightsRef.current, start: 'center bottom' },
            ];

            for (const { target, start } of blocks) {
                if (!target) continue;

                gsap.from(target, {
                    y: 20,
                    opacity: 0,
                    duration: 0.55,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: target,
                        start,
                        once: true,
                    },
                });
            }
        },
        { scope: pageRef, dependencies: [reducedMotion] }
    );

    return (
        <article ref={pageRef} className="prose-page max-w-[65ch] [--section-gap:1.75rem]">
            <header ref={headerRef} className="mb-8">
                <h1 className="text-[2rem]">Manuha Software - Privacy Policy</h1>

                <p className="text-sm text-muted-foreground">
                    Last updated: <time dateTime="2026-12">December 2026</time>
                </p>

                <p>
                    Manuha Software (Dominik Zalewa, Poland) respects your privacy. This Privacy Policy explains what personal data we collect when you visit{' '}<a href="https://manuhasoftware.com">manuhasoftware.com</a>, join our waitlist, contact us, or purchase the .NET 10 + React SaaS Starter Kit, and how we process and protect that data under the General Data Protection Regulation (GDPR) and applicable Polish data protection laws.
                </p>
            </header>

            <section ref={controllerRef} aria-labelledby="data-controller">
                <h2 id="data-controller">1. Data Controller</h2>

                <p>
                    The controller responsible for processing personal data described in this Privacy Policy is:
                </p>
                <p>
                    Manuha Software - Dominik Zalewa
                    <br />
                    Poland
                    <br />
                    Contact:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
            </section>

            <section ref={collectedRef} aria-labelledby="data-collected">
                <h2 id="data-collected">2. What Data We Collect</h2>

                <ul>
                    <li>
                        <strong>Waitlist:</strong> Your email address when you sign up to be notified about the starter kit launch. Providing it is voluntary. We also process your confirmation and consent status to manage your subscription.
                    </li>
                    <li>
                        <strong>Purchases & Fulfillment:</strong> When you buy the starter kit through Polar.sh, Polar handles payment processing as our Merchant of Record. We receive the information necessary to fulfill your order and maintain relevant business records, such as your name, email address, order details, and GitHub username where required for private repository access.
                    </li>
                    <li>
                        <strong>Support / Contact:</strong> Information you voluntarily provide when contacting us, including your email address and the contents of your correspondence.
                    </li>
                    <li>
                        <strong>Technical Data:</strong> Standard server logs processed by our hosting provider, potentially including your IP address, browser type, requested resources, and timestamps, for website security, troubleshooting, and reliability.
                    </li>
                </ul>
                <p>
                    Providing an email address is necessary to receive waitlist communications. Purchase and fulfillment information is necessary to process your order and provide the purchased Product. If you do not provide the information required for these purposes, we may be unable to provide the corresponding service.
                </p>
                <p>
                    We do not intentionally collect sensitive personal data through this website.
                </p>
                <p>
                    This website does not use cookies or analytics tools, and we do not make decisions about you by automated means or profiling.
                </p>
            </section>

            <section ref={usageRef} aria-labelledby="how-we-use-data">
                <h2 id="how-we-use-data">3. Why We Use Your Data</h2>

                <ul>
                    <li>
                        <strong>Waitlist emails:</strong> Sending launch notifications and the founding discount code, based on your consent under Art. 6(1)(a) GDPR. You provide consent by ticking an initially unchecked checkbox and confirming your email address through a confirmation email. Every marketing email contains an unsubscribe link.
                    </li>
                    <li>
                        <strong>Repository access and product fulfillment:</strong> Processing your order and providing access to the purchased Product, necessary for the performance of our contract with you under Art. 6(1)(b) GDPR.
                    </li>
                    <li>
                        <strong>Product-related communications:</strong> Providing essential information about your purchase, access, and material product updates, where necessary for contract performance under Art. 6(1)(b) GDPR or based on our legitimate interests under Art. 6(1)(f) GDPR, as applicable.
                    </li>
                    <li>
                        <strong>Support and licensing inquiries:</strong> Responding to your requests and providing assistance, based on pre-contractual measures or contract performance under Art. 6(1)(b) GDPR, or our legitimate interest in handling inquiries and protecting our business under Art. 6(1)(f) GDPR, as applicable.
                    </li>
                    <li>
                        <strong>Legal, tax, and accounting obligations:</strong> Complying with applicable legal obligations under Art. 6(1)(c) GDPR.
                    </li>
                    <li>
                        <strong>Server logs for security and reliability:</strong> Protecting the website, detecting misuse, and maintaining reliable services, based on our legitimate interests under Art. 6(1)(f) GDPR.
                    </li>
                </ul>
                <p>
                    We do not sell, rent, or trade your personal data to third parties.
                </p>
                <p>
                    Where processing is based on your consent, you may withdraw that consent at any time. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.
                </p>
            </section>

            <section ref={providersRef} aria-labelledby="third-party-services">
                <h2 id="third-party-services">4. Service Providers & International Transfers</h2>

                <p>
                    We rely on third-party providers to operate the website, process orders, and deliver the Product. Depending on the service, these providers may process personal data on our behalf or act as independent data controllers.
                </p>
                <ul>
                    <li>
                        <strong>Polar.sh:</strong> Checkout, Merchant of Record services, payment processing, invoicing, and automated access management. Polar acts as an independent controller for certain payment, tax, and invoicing activities.
                    </li>
                    <li>
                        <strong>GitHub:</strong> Private repository hosting and access delivery.
                    </li>
                    <li>
                        <strong>Resend:</strong> Sending waitlist confirmation messages, launch notifications, and transactional emails.
                    </li>
                    <li>
                        <strong>Vercel:</strong> Website hosting, infrastructure, and server logs.
                    </li>
                </ul>
                <p>
                    These providers process personal data according to their respective privacy policies, contractual arrangements, and applicable data protection obligations. Where a provider acts as our processor, we rely on appropriate data processing agreements.
                </p>
                <p>
                    Some providers may process personal data outside the European Economic Area (EEA), including in the United States. Where such transfers take place, they must rely on an applicable legal transfer mechanism under GDPR Chapter V, such as an adequacy decision covering the relevant recipient or the European Commission's Standard Contractual Clauses, together with any additional safeguards required by applicable law.
                </p>
                <p>
                    The specific transfer mechanism depends on the provider, its applicable certifications, and the processing arrangement involved.
                </p>
            </section>

            <section ref={retentionRef} aria-labelledby="data-retention">
                <h2 id="data-retention">5. Data Retention</h2>

                <p>
                    We retain personal data only for as long as necessary to fulfill the purposes described in this Privacy Policy, including applicable legal, accounting, and tax obligations.
                </p>
                <ul>
                    <li>
                        <strong>Waitlist emails:</strong> Kept until you unsubscribe or request deletion. We may retain minimal information necessary to record your withdrawal of consent and prevent further unwanted communications.
                    </li>
                    <li>
                        <strong>Customer and order records:</strong> Retained for as long as necessary to provide repository access, fulfill contractual obligations, and handle support. Records required for accounting and tax purposes are retained for the periods prescribed by applicable Polish law.
                    </li>
                    <li>
                        <strong>Support emails:</strong> Retained until the inquiry is resolved and afterwards only for as long as reasonably necessary to document the correspondence, handle potential claims, or fulfill legal obligations.
                    </li>
                    <li>
                        <strong>Server logs:</strong> Retained by our hosting provider according to its applicable retention periods and our operational and security requirements.
                    </li>
                </ul>
                <p>
                    When personal data is no longer necessary for its intended purpose and no legal obligation requires further retention, it is deleted or anonymized.
                </p>
            </section>

            <section ref={rightsRef} aria-labelledby="your-rights">
                <h2 id="your-rights">6. Your Rights (GDPR)</h2>

                <p>
                    Subject to the conditions and limitations set out in applicable law, you have the right to:
                </p>
                <ul>
                    <li>Request access to the personal data we hold about you.</li>
                    <li>Request correction of inaccurate or incomplete personal data.</li>
                    <li>Request deletion of your personal data where applicable.</li>
                    <li>Withdraw consent at any time, without affecting the lawfulness of earlier processing.</li>
                    <li>Object to processing based on legitimate interests and request restriction of processing where applicable.</li>
                    <li>Request data portability where the legal requirements are met.</li>
                    <li>Lodge a complaint with a supervisory authority. In Poland, this is the President of the Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych - UODO).</li>
                </ul>
                <p>
                    You may exercise your rights by contacting us at:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
                <p>
                    We may need to verify your identity before responding to certain requests. We will respond within the time limits required by applicable data protection law.
                </p>
            </section>
        </article>
    );
}

export default PrivacyPage;
