import { Link } from 'react-router-dom';
import ManuhaLogo from '../assets/MANUHALogo.svg?react';
import styles from './NavBar.module.css';
import NavItem from './NavItem';

function NavBar() {
    return (
        <header className={`${styles.navbar} fixed inset-x-0 top-0 z-100 h-(--navbar-height) bg-surface/70 backdrop-blur-md`}>
            <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-4">
                <Link
                    to="/"
                    aria-label="Manuha Software"
                    className={`${styles.brand} inline-flex min-w-0 items-center gap-1.5 p-1 whitespace-nowrap sm:gap-2`}
                >
                    <ManuhaLogo aria-hidden="true" className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
                    <span className="heading hidden truncate text-[1.45rem] leading-none font-bold tracking-tight min-[360px]:inline sm:text-[2.25rem]">
                        <span>Manuha</span>
                        <span className="hidden min-[480px]:inline"> Software</span>
                    </span>
                </Link>
                <nav aria-label="Primary" className="shrink-0">
                    <ul className="flex items-center gap-2 sm:gap-3">
                        <li>
                            <NavItem to="/" label="Home" end />
                        </li>
                        <li>
                            <NavItem to="/saas-kit" label="SaaS Kit" />
                        </li>
                    </ul>
                </nav>
            </div>
            <div aria-hidden="true" className={`${styles.line} pointer-events-none absolute inset-x-0 bottom-0 h-px`} />
        </header>
    );
}

export default NavBar;
