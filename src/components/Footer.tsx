import { NavLink } from 'react-router-dom';
import { SOCIAL_LINKS } from '../constants/site';

const LIST_CLASS = 'flex flex-wrap gap-x-6 gap-y-3';

function Footer() {
    return (
        <footer className="bg-surface">
            <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-6 px-4 py-8">
                <nav aria-label="Footer">
                    <ul className={LIST_CLASS}>
                        <li><NavLink to="/privacy">Privacy</NavLink></li>
                        <li><NavLink to="/terms">Terms</NavLink></li>
                    </ul>
                </nav>
                <nav aria-label="Social">
                    <ul className={LIST_CLASS}>
                        {SOCIAL_LINKS.map(function (link) {
                            return <li key={link.name}><a href={link.href}>{link.name}</a></li>;
                        })}
                    </ul>
                </nav>
                <p className="w-full">&copy; {new Date().getFullYear()} Manuha Software</p>
            </div>
        </footer>
    );
}

export default Footer;