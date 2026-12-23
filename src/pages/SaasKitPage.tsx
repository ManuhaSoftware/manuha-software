import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import WaitListForm from '../components/WaitListForm';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function SaasKitPage() {
    const pageRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const plannedRef = useRef<HTMLElement>(null);
    const audienceRef = useRef<HTMLElement>(null);
    const notForRef = useRef<HTMLElement>(null);
    const pricingRef = useRef<HTMLElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useGSAP(
        () => {
            if (reducedMotion) return;

            const blocks: Array<{ target: HTMLElement | null; start: string }> = [
                { target: headerRef.current, start: 'top bottom' },
                { target: plannedRef.current, start: 'center bottom' },
                { target: audienceRef.current, start: 'center bottom' },
                { target: notForRef.current, start: 'center bottom' },
                { target: pricingRef.current, start: 'center bottom' },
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
        <article ref={pageRef} className="prose-page">
            <header ref={headerRef} className="mb-12">
                <h1>Manuha Core</h1>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    .NET 10 + React B2B SaaS starter kit
                </p>
                <p className="text-lg">
                    Skip weeks of rebuilding authentication, multi-tenancy, and application infrastructure. Own the source code, understand the architecture, and start building your product.
                </p>

                <WaitListForm />
            </header>

            <section ref={plannedRef} aria-labelledby="planned-for-v1">
                <h2 id="planned-for-v1">Planned for v1</h2>
                <ul>
                    <li>Authentication and authorization, with clearly documented flows.</li>
                    <li>Tenant isolation through EF Core query filters, with tests demonstrating isolation.</li>
                    <li>Background job processing through Hangfire.</li>
                    <li>Stripe webhook handling with idempotency.</li>
                    <li>Docker Compose for local development.</li>
                    <li>AI-agent instructions and conventions for Cursor and Claude Code.</li>
                </ul>
            </section>

            <section ref={audienceRef} aria-labelledby="who-its-for">
                <h2 id="who-its-for">Who it's for</h2>
                <ul>
                    <li>Solo founders and indie developers building a B2B SaaS on .NET and React.</li>
                    <li>Small teams and agencies delivering custom internal tools or client MVPs.</li>
                </ul>
            </section>

            <section ref={notForRef} aria-labelledby="not-for">
                <h2 id="not-for">And NOT for</h2>
                <ul>
                    <li>Developers looking for a no-code SaaS builder.</li>
                    <li>Projects using a different backend or frontend stack.</li>
                    <li>Teams looking for a fully managed SaaS platform.</li>
                </ul>
            </section>

            <section ref={pricingRef} aria-labelledby="pricing-license">
                <h2 id="pricing-license">Pricing & License</h2>
                <ul>
                    <li>
                        <strong>One-time payment:</strong> $99 Founding launch price with <code>FOUNDING50</code> code ($199 regular). No monthly subscription.
                    </li>
                    <li>
                        <strong>Unlimited End Products:</strong> Build and monetize as many SaaS apps or client projects as you want.
                    </li>
                    <li>
                        <strong>Private GitHub repo:</strong> Instant access delivered via Polar.sh upon launch.
                    </li>
                </ul>
                <p>
                    Read the full <Link to="/terms">commercial license terms</Link> to know what you can do.
                </p>
            </section>
        </article>
    );
}

export default SaasKitPage;
