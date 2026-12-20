import type { ReactNode } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';

type LayoutProps = {
    children: ReactNode;
};

function Layout({ children }: LayoutProps) {
    return (
        <div className="flex min-h-dvh flex-col">
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <NavBar />
            <main id="main-content" tabIndex={-1} className="grow pt-(--navbar-height)">
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default Layout;