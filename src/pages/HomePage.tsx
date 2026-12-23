import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CONTACT_EMAIL } from '../constants/site';
import WaitListForm from '../components/WaitListForm';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const heroSectionRef = useRef<HTMLElement>(null);
    const aboutSectionRef = useRef<HTMLElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useGSAP(
        () => {
            if (reducedMotion) return;

            const blocks: Array<{ target: HTMLElement | null; start: string }> = [
                { target: heroSectionRef.current, start: 'top bottom' },
                { target: aboutSectionRef.current, start: 'center bottom' },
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
        <div ref={pageRef} className="prose-page [--section-gap:3rem]">
            <section ref={heroSectionRef} aria-labelledby="hero-heading">
                <h1 id="hero-heading">
                    Manuha Core - a .NET 10 + React SaaS foundation you can understand and extend.
                </h1>
                <p>
                    Start with authentication, tenant isolation, and a pragmatic architecture already in place. No bloated framework, unnecessary abstractions, or weeks spent rebuilding the basics.
                </p>
                <p>
                    Built for developers who want to work with their own codebase - whether they're writing code themselves or using AI coding agents.
                </p>

                <WaitListForm />

                <p className="mt-4">
                    <Link to="/saas-kit">
                        See what's planned <span aria-hidden="true">→</span>
                    </Link>
                </p>

            </section>

            <section ref={aboutSectionRef} aria-labelledby="about-heading">
                <h2 id="about-heading">About Manuha Software</h2>
                <p>
                    Manuha Software is an independent Polish studio building developer tools and custom software. Manuha Core is our first release.{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`}>Get in touch</a>.
                </p>
            </section>
        </div>
    );
}

export default HomePage;
