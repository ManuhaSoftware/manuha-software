import { NavLink } from 'react-router-dom';
import styles from './Footer.module.css';
import { SOCIAL_LINKS } from '../constants/site';

function Footer() {
    return (
        <footer className={`${styles.footer} border-t border-line bg-surface`}>
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:py-12">
                <div className="flex flex-col gap-3">
                    <LinkOrBrand />
                    <p className="text-sm text-muted">© {new Date().getFullYear()} Manuha Software</p>
                </div>
                <div className="flex w-full flex-wrap justify-around gap-y-6 sm:w-auto sm:justify-start sm:gap-x-16">
                    <nav aria-label="Footer">
                        <ul className="flex flex-col gap-2.5 text-sm">
                            <li><NavLink to="/privacy" className="text-muted transition-colors hover:text-text">Privacy</NavLink></li>
                            <li><NavLink to="/terms" className="text-muted transition-colors hover:text-text">Terms</NavLink></li>
                        </ul>
                    </nav>
                    <nav aria-label="Social">
                        <ul className="flex flex-col gap-2.5 text-sm">
                            {SOCIAL_LINKS.map((link) => {
                                return (
                                    <li key={link.name}>
                                        <a href={link.href} className="text-muted transition-colors hover:text-text">
                                            {link.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    );
}

function LinkOrBrand() {
    return <span className="font-heading text-base tracking-wide text-text">Manuha Software</span>;
}

export default Footer;
