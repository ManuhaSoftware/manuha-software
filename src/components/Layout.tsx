import type { ReactNode } from 'react';
import styles from './Layout.module.css';
import NavBar from './NavBar';
import Footer from './Footer';

type LayoutProps = {
    children: ReactNode;
};

function Layout({ children }: LayoutProps) {
    return (
        <div className={styles.layout}>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <NavBar />
            <main id="main-content" tabIndex={-1} className={styles.main}>
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default Layout;