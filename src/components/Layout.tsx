import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

type LayoutProps = {
    children: ReactNode;
};

function Layout({ children }: LayoutProps) {
    return (
        <>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <header>
                <Link to="/">ManuhaSoftware</Link>
                <nav aria-label="Primary">
                    <ul>
                        <li><NavLink to="/" end>Home</NavLink></li>
                        <li><NavLink to="/saas-kit">SaaS Kit</NavLink></li>
                    </ul>
                </nav>
            </header>
            <main id="main-content" tabIndex={-1}>
                {children}
            </main>
            <footer>
                <nav aria-label="Legal">
                    <ul>
                        <li><NavLink to="/privacy">Privacy</NavLink></li>
                        <li><NavLink to="/terms">Terms</NavLink></li>
                    </ul>
                </nav>
                <p>&copy; {new Date().getFullYear()} ManuhaSoftware</p>
            </footer>
        </>
    );
}

export default Layout;