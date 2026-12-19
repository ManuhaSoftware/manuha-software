import { Link, NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';

function NavBar() {
    return (
        <header className={styles.navbar}>
            <div className={styles.inner}>
                <Link to="/">Manuha Software</Link>
                <nav aria-label="Primary">
                    <ul className={styles.list}>
                        <li><NavLink to="/" end>Home</NavLink></li>
                        <li><NavLink to="/saas-kit">SaaS Kit</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default NavBar;