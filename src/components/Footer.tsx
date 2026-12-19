import { NavLink } from 'react-router-dom';
import styles from './Footer.module.css';
import { SOCIAL_LINKS } from '../constants/site';

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <nav aria-label="Footer">
                    <ul className={styles.list}>
                        <li><NavLink to="/saas-kit">SaaS Kit</NavLink></li>
                        <li><NavLink to="/privacy">Privacy</NavLink></li>
                        <li><NavLink to="/terms">Terms</NavLink></li>
                    </ul>
                </nav>
                <nav aria-label="Social">
                    <ul className={styles.list}>
                        {SOCIAL_LINKS.map(function (link) {
                            return <li key={link.name}><a href={link.href}>{link.name}</a></li>;
                        })}
                    </ul>
                </nav>
                <p className={styles.copyright}>&copy; {new Date().getFullYear()} Manuha Software</p>
            </div>
        </footer>
    );
}

export default Footer;