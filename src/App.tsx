import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import ScrollTriggerSync from './utils/ScrollToTriggerSync';
import './styles/global.css';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import SaasKitPage from './pages/SaasKitPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import ConfirmPage from './pages/ConfirmPage';
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion';
import { SCROLL_LERP } from './constants/scroll';

function App() {
    const reducedMotion = usePrefersReducedMotion();

    const content = (
        <BrowserRouter>
            <ScrollToTop />
            {!reducedMotion && <ScrollTriggerSync />}
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/saas-kit" element={<SaasKitPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/confirm" element={<ConfirmPage />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );

    if (reducedMotion) {
        return content;
    }

    return (
        <ReactLenis root options={{ lerp: SCROLL_LERP, autoRaf: false }}>
            {content}
        </ReactLenis>
    );
}

export default App;