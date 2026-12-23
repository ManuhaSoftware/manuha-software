
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function TermsPage() {
    const pageRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const definitionsRef = useRef<HTMLElement>(null);
    const grantRef = useRef<HTMLElement>(null);
    const restrictionsRef = useRef<HTMLElement>(null);
    const ownershipRef = useRef<HTMLElement>(null);
    const purchaseRef = useRef<HTMLElement>(null);
    const warrantyRef = useRef<HTMLElement>(null);
    const liabilityRef = useRef<HTMLElement>(null);
    const terminationRef = useRef<HTMLElement>(null);
    const governingLawRef = useRef<HTMLElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useGSAP(
        () => {
            if (reducedMotion) return;

            const blocks: Array<{ target: HTMLElement | null; start: string }> = [
                { target: headerRef.current, start: 'top bottom' },
                { target: definitionsRef.current, start: 'center bottom' },
                { target: grantRef.current, start: 'center bottom' },
                { target: restrictionsRef.current, start: 'center bottom' },
                { target: ownershipRef.current, start: 'center bottom' },
                { target: purchaseRef.current, start: 'center bottom' },
                { target: warrantyRef.current, start: 'center bottom' },
                { target: liabilityRef.current, start: 'center bottom' },
                { target: terminationRef.current, start: 'center bottom' },
                { target: governingLawRef.current, start: 'center bottom' },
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
                <h1 className="text-[2rem]">Manuha Software - Commercial Starter Kit License</h1>

                <p className="text-sm text-muted-foreground">
                    Copyright © <time dateTime="2026">2026</time> Manuha Software (Dominik Zalewa). All rights reserved.
                    <br />
                    Last updated: <time dateTime="2026-12">December 2026</time>
                </p>

                <p>
                    By purchasing, downloading, accessing, or using the Manuha Software .NET 10 + React SaaS Starter Kit (the “Product”), you (“Licensee”) agree to be bound by this Agreement.
                </p>
            </header>

            <section ref={definitionsRef} aria-labelledby="definitions">
                <h2 id="definitions">1. Definitions</h2>

                <ul>
                    <li>
                        <strong>“Agreement”</strong> means this license.
                    </li>
                    <li>
                        <strong>“End Product”</strong> means a software application, website, or internal tool that you build using the Product, in which the Product's code is incorporated into a larger, different application and is not offered as a standalone starter kit, template, or boilerplate.
                    </li>
                </ul>
            </section>

            <section ref={grantRef} aria-labelledby="grant-of-license">
                <h2 id="grant-of-license">2. Grant of License</h2>

                <p>
                    Subject to payment and compliance with this Agreement, Manuha Software grants you a non-exclusive, non-transferable, non-sublicensable license to:
                </p>
                <ul>
                    <li>Access and modify the Product source code.</li>
                    <li>
                        Use the Product to build, deploy, and monetize an unlimited number of End Products (SaaS applications, internal tools, or commercial software projects) for yourself or your clients.
                    </li>
                    <li>
                        Deliver an End Product, including its source code and the portions of the Product incorporated into it, to a client, provided that the client receives those portions solely as part of the End Product and not as a standalone starter kit, template, or boilerplate.
                    </li>
                    <li>
                        Grant clients the rights reasonably necessary to use, maintain, and modify their delivered End Products, including the incorporated portions of the Product, without granting them the right to redistribute or extract those portions as a standalone product.
                    </li>
                </ul>
                <p>
                    One license covers one individual developer. Each additional developer who accesses the Product source code needs their own license.
                </p>
            </section>

            <section ref={restrictionsRef} aria-labelledby="restrictions">
                <h2 id="restrictions">3. Restrictions</h2>

                <p>You may NOT:</p>
                <ul>
                    <li>
                        Resell, redistribute, sublicense, rent, lease, or transfer the Product (or any substantial portion of its source code) as a standalone product, template, or starter kit.
                    </li>
                    <li>
                        Publish or make the Product source code publicly available (including in any public GitHub/GitLab repository or under any open-source license).
                    </li>
                    <li>
                        Share your repository access or zip copies of the Product with third parties who do not hold a valid license, other than as expressly allowed for client delivery in Section 2.
                    </li>
                    <li>
                        Use the Product to create a competing boilerplate, starter kit, or framework.
                    </li>
                    <li>
                        Remove or alter this copyright and license notice from the source code.
                    </li>
                </ul>
            </section>

            <section ref={ownershipRef} aria-labelledby="ownership-ip">
                <h2 id="ownership-ip">4. Ownership & Intellectual Property</h2>

                <p>
                    Manuha Software retains all ownership and intellectual property rights in and to the Product, except for third-party libraries, frameworks, and packages included in it (such as .NET, React, and other NuGet and npm dependencies), which remain subject to their respective licenses.
                </p>
                <p>
                    You retain full ownership of the original custom code you write and the End Products you build using the Product. This does not transfer ownership of the Product's underlying source code or intellectual property to you.
                </p>
            </section>

            <section ref={purchaseRef} aria-labelledby="purchase-payment">
                <h2 id="purchase-payment">5. Purchase, Payment & Refunds</h2>

                <p>
                    The Product is sold through Polar.sh, which acts as Merchant of Record and handles payment processing, applicable taxes, and invoicing. The purchase is subject to the applicable checkout terms and purchase conditions presented by Polar.
                </p>
                <p>
                    Where applicable, consumers have statutory rights of withdrawal and rights relating to the conformity of digital content under the laws governing their purchase. Nothing in this Agreement excludes or limits those mandatory rights.
                </p>
                <p>
                    If the Product is supplied as digital content before the expiry of a statutory withdrawal period, any loss of the right of withdrawal will only occur where the applicable legal requirements are satisfied, including the consumer's prior express consent to immediate supply and acknowledgment that beginning supply results in the loss of that right.
                </p>
                <p>
                    Any required confirmation of that consent and acknowledgment must be provided on a durable medium. The applicable checkout process is responsible for collecting and confirming these requirements.
                </p>
                <p>
                    Refund requests are handled in accordance with applicable consumer law and the purchase and refund conditions presented at checkout. Nothing in this Agreement restricts any mandatory statutory refund or withdrawal rights.
                </p>
            </section>

            <section ref={warrantyRef} aria-labelledby="warranty-disclaimer">
                <h2 id="warranty-disclaimer">6. Warranty Disclaimer</h2>

                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE PRODUCT IS PROVIDED “AS IS” AND “AS AVAILABLE”, WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
                </p>
                <p>
                    Manuha Software does not guarantee uninterrupted operation, compatibility with every third-party service or environment, or suitability for any particular project or business requirement.
                </p>
                <p>
                    Nothing in this Agreement excludes or limits mandatory statutory rights or remedies, including consumer rights relating to the conformity of digital content, or any liability that cannot legally be excluded.
                </p>
            </section>

            <section ref={liabilityRef} aria-labelledby="limitation-of-liability">
                <h2 id="limitation-of-liability">7. Limitation of Liability</h2>

                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, MANUHA SOFTWARE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM THE USE OF OR INABILITY TO USE THE PRODUCT.
                </p>
                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, MANUHA SOFTWARE'S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THE PRODUCT OR THIS AGREEMENT SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE PRODUCT.
                </p>
                <p>
                    Nothing in this Section excludes or limits liability for intentional damage, liability that cannot legally be excluded or limited, or mandatory consumer rights and remedies.
                </p>
            </section>

            <section ref={terminationRef} aria-labelledby="termination">
                <h2 id="termination">8. Termination</h2>

                <p>
                    This license automatically terminates if you materially breach any of its terms and fail to remedy the breach where a remedy is legally required or reasonably possible.
                </p>
                <p>
                    Upon termination, you must cease all use of the Product source code outside End Products already delivered or deployed and destroy any standalone copies in your possession, except where retention is required by law.
                </p>
                <p>
                    End Products already delivered or deployed before termination are not affected, provided you comply with this Agreement and stop using the Product source code to create new End Products.
                </p>
            </section>

            <section ref={governingLawRef} aria-labelledby="governing-law">
                <h2 id="governing-law">9. Governing Law</h2>

                <p>
                    This Agreement is governed by the laws of Poland. Nothing in this provision deprives consumers of mandatory protections afforded by the laws of their country of habitual residence where applicable.
                </p>
                <p>
                    Contact:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
            </section>
        </article>
    );
}

export default TermsPage;
