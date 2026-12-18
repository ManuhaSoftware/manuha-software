import { useSyncExternalStore } from 'react';

const mql = window.matchMedia('(prefers-reduced-motion: reduce)');

function subscribe(callback: () => void) {
    mql.addEventListener('change', callback);
    return function () {
        mql.removeEventListener('change', callback);
    };
}

function getSnapshot() {
    return mql.matches;
}

function getServerSnapshot() {
    return false;
}

function usePrefersReducedMotion() {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export default usePrefersReducedMotion;