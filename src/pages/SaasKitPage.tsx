import { Link } from 'react-router-dom';
import WaitListForm from '../components/WaitListForm';

function SaasKitPage() {
    return (
        <article className="prose-page">
            <header className="mb-12">
                <p className="text-sm font-semibold uppercase tracking-wide text-muted">Manuha Core</p>
                <h1>Lightweight .NET 10 + React B2B SaaS starter kit.</h1>
                <p className="text-lg">
                    Skip weeks of auth, multi-tenancy, and architecture setup. Own the source code and ship straight to production.
                </p>

                <div className="mt-6 rounded-md border border-border p-5">
                    <WaitListForm />
                    <p className="mt-3 mb-0 text-sm">
                        <strong>$99 Founding launch price</strong> with code <code>FOUNDING50</code> (regular $199). One email at launch.
                    </p>
                </div>
            </header>

            <section aria-labelledby="whats-included">
                <h2 id="whats-included">What&apos;s inside</h2>

                <ul>
                    <li>
                        <strong>Multi-tenancy & auth:</strong> Tenant isolation via EF Core query filters, authentication, and role-based access wired out of the box.
                    </li>
                    <li>
                        <strong>.NET 10 backend:</strong> Clean, pragmatic architecture with minimal abstractions so you can extend it without fighting a framework.
                    </li>
                    <li>
                        <strong>React + TypeScript frontend:</strong> Fast Vite setup with routing, typed API integration, and clean CSS Modules.
                    </li>
                    <li>
                        <strong>AI-agent-ready docs:</strong> Structured conventions and context files so tools like Cursor and Claude Code follow your architecture.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="who-its-for">
                <h2 id="who-its-for">Who it&apos;s for</h2>

                <ul>
                    <li>Solo founders and indie developers building a B2B SaaS on .NET and React.</li>
                    <li>Small teams and agencies delivering custom internal tools or client MVPs faster.</li>
                </ul>
            </section>

            <section aria-labelledby="pricing-license">
                <h2 id="pricing-license">Pricing & License</h2>

                <ul>
                    <li>
                        <strong>One-time payment:</strong> $99 Founding launch price with <code>FOUNDING50</code> ($199 regular). No monthly subscription.
                    </li>
                    <li>
                        <strong>Unlimited End Products:</strong> Build and monetize as many SaaS apps or client projects as you want.
                    </li>
                    <li>
                        <strong>Private GitHub repo:</strong> Instant access delivered via Polar.sh upon launch.
                    </li>
                </ul>
                <p>
                    Read the full <Link to="/terms">commercial license terms</Link>.
                </p>
            </section>

            <footer className="mt-12 border-t border-border pt-6">
                <Link to="/">
                    <span aria-hidden="true">←</span> Back to home
                </Link>
            </footer>
        </article>
    );
}

export default SaasKitPage;