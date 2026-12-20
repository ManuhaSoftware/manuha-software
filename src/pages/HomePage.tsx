import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../constants/site';
import WaitListForm from '../components/WaitListForm';

function HomePage() {
    return (
        <div className="prose-page [--section-gap:3rem]">
            <section aria-labelledby="hero-heading">
                <h1 id="hero-heading">A .NET 10 + React SaaS foundation you can understand.</h1>
                <p>Includes auth, tenant isolation, clean architecture, and AI-agent-ready docs.</p>

                <WaitListForm />
                <p className="mt-3 text-sm text-muted">$99 Founding pre-order vs. $199 regular. One email at launch.</p>

                <p>
                    <Link to="/saas-kit">See what&apos;s inside <span aria-hidden="true">→</span></Link>
                </p>
            </section>

            <section aria-labelledby="why-heading">
                <h2 id="why-heading">Why this exists</h2>
                <ul>
                    <li>
                        <strong>Skip the boilerplate:</strong> Multi-tenant auth, EF Core isolation, and React setup already wired.
                    </li>
                    <li>
                        <strong>Built for humans & AI agents:</strong> Clean conventions and structured context so Cursor and Claude Code actually follow your architecture.
                    </li>
                    <li>
                        <strong>Own the code:</strong> No black-box SaaS wrappers, no monthly subscription. One-time purchase, private GitHub repo.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="about-heading">
                <h2 id="about-heading">About Manuha Software</h2>
                <p>
                    Manuha Software is an independent studio building lightweight, production-ready developer tools and custom MVPs. Manuha Core is our first release. Curious about a custom MVP sprint? <a href={`mailto:${CONTACT_EMAIL}`}>Get in touch</a>.
                </p>
            </section>
        </div>
    );
}

export default HomePage;