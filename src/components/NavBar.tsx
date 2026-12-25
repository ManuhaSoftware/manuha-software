import { useEffect, /* useRef, */useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLenis } from 'lenis/react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import ManuhaLogo from '../assets/MANUHALogo.svg?react';
import styles from './NavBar.module.css';
import { NAV_LINKS } from '../constants/site';
// import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { Button } from '@/components/ui/button';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const DESKTOP_LINK_CLASS = 'rounded-lg px-4 py-2 text-base font-medium whitespace-nowrap motion-safe:active:scale-95 aria-[current=page]:text-cta';
const MOBILE_LINK_CLASS = 'block rounded-lg px-4 py-3 text-lg font-medium hover:bg-muted aria-[current=page]:text-cta';

function NavBar() {
    const [open, setOpen] = useState(false);
    // const headerRef = useRef<HTMLElement>(null);
    const lenis = useLenis();
    // const reducedMotion = usePrefersReducedMotion();

    // useGSAP(
    //     () => {
    //         if (reducedMotion || !headerRef.current) return;

    //         gsap.from(headerRef.current, {
    //             y: -20,
    //             opacity: 0,
    //             duration: 0.55,
    //             ease: 'power2.out',
    //             clearProps: 'transform,opacity',
    //         });
    //     },
    //     { scope: headerRef, dependencies: [reducedMotion] }
    // );

    useEffect(function () {
        if (!lenis || !open) {
            return undefined;
        }

        lenis.stop();

        return function () {
            lenis.start();
        };
    }, [open, lenis]);

    return (
        <header /* ref={headerRef} */ className={`${styles.navbar} fixed inset-x-0 top-0 z-40 h-(--navbar-height) bg-surface/70 backdrop-blur-md`}>
            <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-4">
                <Link to="/" aria-label="Manuha Software" className={`${styles.brand} inline-flex min-w-0 items-center gap-1.5 p-1 whitespace-nowrap sm:gap-2`}>
                    <ManuhaLogo aria-hidden="true" className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />

                    <span className="heading hidden truncate text-[1.45rem] leading-none font-bold tracking-tight min-[360px]:inline sm:text-[2.25rem]">
                        <span>Manuha</span>
                        <span className="hidden min-[480px]:inline"> Software</span>
                    </span>
                </Link>

                <NavigationMenu viewport={false} aria-label="Primary" className="hidden md:flex">
                    <NavigationMenuList className="gap-2">
                        {NAV_LINKS.map(function (link) {
                            return (
                                <NavigationMenuItem key={link.to}>
                                    <NavigationMenuLink asChild className={DESKTOP_LINK_CLASS}>
                                        <NavLink to={link.to} end={link.end}>{link.label}</NavLink>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            );
                        })}
                    </NavigationMenuList>
                </NavigationMenu>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="Open menu" className="size-11 cursor-pointer md:hidden">
                            <FontAwesomeIcon icon={faBars} size="lg" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" aria-describedby={undefined} className="bg-surface">
                        <SheetHeader>
                            <SheetTitle>Menu</SheetTitle>
                        </SheetHeader>

                        <nav aria-label="Mobile" className="px-4">
                            <ul className="flex flex-col gap-1">
                                {NAV_LINKS.map(function (link) {
                                    return (
                                        <li key={link.to}>
                                            <SheetClose asChild>
                                                <NavLink to={link.to} end={link.end} className={MOBILE_LINK_CLASS}>{link.label}</NavLink>
                                            </SheetClose>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
            <div aria-hidden="true" className={`${styles.line} pointer-events-none absolute inset-x-0 bottom-0 h-px`} />
        </header>
    );
}

export default NavBar;
