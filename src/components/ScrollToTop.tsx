import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';

function ScrollToTop() {
    const { pathname } = useLocation();
    const lenis = useLenis();

    useEffect(function () {
        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, lenis]);

    return null;
}

export default ScrollToTop;