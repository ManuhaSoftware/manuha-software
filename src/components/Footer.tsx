import { useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import ManuhaLogo from '../assets/MANUHALogo.svg?react';
import styles from './Footer.module.css';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../constants/site';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICONS: Record<string, IconDefinition> = {
    X: faXTwitter,
    LinkedIn: faLinkedin,
    GitHub: faGithub,
};

const HEADING_CLASS = 'heading mb-4 text-sm font-semibold tracking-wider text-text uppercase';
const LIST_CLASS = 'flex flex-col gap-3';
const LINK_CLASS = 'inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-text hover:underline';

function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useGSAP(
        () => {
            if (reducedMotion || !footerRef.current) return;

            gsap.from(footerRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.55,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top bottom',
                    once: true,
                },
            });
        },
        { scope: footerRef, dependencies: [reducedMotion] }
    );

    return (
        <footer ref={footerRef} className={`${styles.footer} border-t border-line bg-surface`}>
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr]">
                <div className="flex max-w-sm flex-col gap-4">
                    <Link to="/" className="inline-flex items-center gap-2 self-start">
                        <ManuhaLogo aria-hidden="true" className="h-8 w-8 shrink-0" />
                        <span className="heading text-xl font-bold tracking-tight text-text">Manuha Software</span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        Independent software development studio.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 md:contents">
                    <nav aria-labelledby="footer-legal-heading">
                        <h2 id="footer-legal-heading" className={HEADING_CLASS}>Legal</h2>
                        <ul className={LIST_CLASS}>
                            <li><NavLink to="/privacy" className={LINK_CLASS}>Privacy Policy</NavLink></li>
                            <li><NavLink to="/terms" className={LINK_CLASS}>Terms & License</NavLink></li>
                        </ul>
                    </nav>

                    <nav aria-labelledby="footer-connect-heading">
                        <h2 id="footer-connect-heading" className={HEADING_CLASS}>Connect</h2>
                        <ul className={LIST_CLASS}>
                            <li>
                                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
                                    <FontAwesomeIcon icon={faEnvelope} fixedWidth />
                                    Email
                                </a>
                            </li>
                            {SOCIAL_LINKS.map(function (link) {
                                return (
                                    <li key={link.name}>
                                        <a href={link.href} className={LINK_CLASS}>
                                            <FontAwesomeIcon icon={SOCIAL_ICONS[link.name]} fixedWidth />
                                            {link.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="border-t border-border">
                <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Manuha Software. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
