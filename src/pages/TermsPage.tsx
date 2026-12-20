function TermsPage() {
    return (
        <article className="prose-page max-w-[65ch] [--section-gap:1.75rem]">
            <header className="mb-8">
                <h1 className="text-[2rem]">Manuha Software - Commercial Starter Kit License</h1>

                <p className="text-sm text-muted">
                    Copyright © <time dateTime="2026">2026</time> Manuha Software (Dominik Zalewa). All rights reserved.
                    <br />
                    Last updated: <time dateTime="2026-12">December 2026</time>
                </p>

                <p>
                    By purchasing, downloading, accessing, or using the Manuha Software .NET 10 + React SaaS Starter Kit (the “Product”), you (“Licensee”) agree to be bound by this Agreement.
                </p>
            </header>

            <section aria-labelledby="definitions">
                <h2 id="definitions">1. Definitions</h2>

                <ul>
                    <li>
                        <strong>“Agreement”</strong> means this license.
                    </li>
                    <li>
                        <strong>“End Product”</strong> means a software application, website, or internal tool that you build using the Product, in which the Product&apos;s code is part of a larger, different application and not offered as a starter kit, template, or boilerplate.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="grant-of-license">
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
                        Deliver an End Product, including the parts of the Product it contains, to a client, as long as the End Product is not a standalone starter kit, template, or boilerplate.
                    </li>
                </ul>
                <p>
                    One license covers one individual developer. Each additional developer who accesses the Product source code needs their own license.
                </p>
            </section>

            <section aria-labelledby="restrictions">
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
                        Share your repository access or zip copies of the Product with third parties who do not hold a valid license, other than as allowed for client delivery in Section 2.
                    </li>
                    <li>
                        Use the Product to create a competing boilerplate, starter kit, or framework.
                    </li>
                    <li>
                        Remove or alter this copyright and license notice from the source code.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="ownership-ip">
                <h2 id="ownership-ip">4. Ownership & Intellectual Property</h2>

                <p>
                    Manuha Software retains all ownership and intellectual property rights in and to the Product, except for third-party libraries, frameworks, and packages included in it (such as .NET, React, and other NuGet and npm dependencies), which remain under their own licenses. You retain full ownership of the custom code you write and the End Products you build using the Product.
                </p>
            </section>

            <section aria-labelledby="purchase-payment">
                <h2 id="purchase-payment">5. Purchase, Payment & Refunds</h2>

                <p>
                    The Product is sold through Polar.sh, which acts as Merchant of Record and processes payment, taxes, and invoicing. Polar&apos;s checkout terms apply to your purchase, including refunds and any right of withdrawal you may have as a consumer. This Agreement governs your use of the Product after purchase.
                </p>
            </section>

            <section aria-labelledby="warranty-disclaimer">
                <h2 id="warranty-disclaimer">6. Warranty Disclaimer</h2>

                <p className="text-sm">
                    THE PRODUCT IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NONINFRINGEMENT.
                </p>
                <p>
                    Nothing in this Agreement limits any rights you have as a consumer under mandatory law.
                </p>
            </section>

            <section aria-labelledby="limitation-of-liability">
                <h2 id="limitation-of-liability">7. Limitation of Liability</h2>

                <p className="text-sm">
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, MANUHA SOFTWARE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM THE USE OR INABILITY TO USE THE PRODUCT. TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE PRODUCT. THIS DOES NOT EXCLUDE LIABILITY FOR INTENTIONAL DAMAGE OR ANY LIABILITY THAT CANNOT BE EXCLUDED BY LAW.
                </p>
            </section>

            <section aria-labelledby="termination">
                <h2 id="termination">8. Termination</h2>

                <p>
                    This license automatically terminates if you breach any of its terms. Upon termination, you must cease all use of the Product and destroy any copies in your possession. End Products you have already deployed are not affected, provided you stop using the Product source code outside of them.
                </p>
            </section>

            <section aria-labelledby="governing-law">
                <h2 id="governing-law">9. Governing Law</h2>

                <p>This Agreement is governed by the laws of Poland, without depriving consumers of the mandatory protections of their country of residence.</p>
                <p>
                    Contact:{' '}<a href="mailto:dominik.zalewa@manuhasoftware.com">dominik.zalewa@manuhasoftware.com</a>
                </p>
            </section>
        </article>
    );
}

export default TermsPage;