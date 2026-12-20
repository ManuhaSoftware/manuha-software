import { Link, NavLink } from 'react-router-dom';

function NavBar() {
    return (
        <header className="fixed inset-x-0 top-0 z-100 h-(--navbar-height) bg-surface">
            <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-4">
                <Link to="/">Manuha Software</Link>
                <nav aria-label="Primary">
                    <ul className="flex items-center gap-6">
                        <li><NavLink to="/" end>Home</NavLink></li>
                        <li><NavLink to="/saas-kit">SaaS Kit</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default NavBar;