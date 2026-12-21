import { NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';

interface NavItemProps {
    to: string;
    label: string;
    end?: boolean;
}

function NavItem({ to, label, end }: NavItemProps) {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''} inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap sm:px-4 sm:text-base`
            }
        >
            <span className={styles.navLabel}>{label}</span>
        </NavLink>
    );
}

export default NavItem;
