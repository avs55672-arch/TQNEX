/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MarketingPage } from './pages/MarketingPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';

function PageView() {
  const { path } = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const renderPage = () => {
    switch (path) {
      case '/about-us':
        return <AboutPage />;
      case '/services/marketing':
        return <MarketingPage />;
      case '/services/web-development':
        return <WebDevelopmentPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0D1B3F]">
      <CustomCursor />
      <ScrollProgressBar />
      <Header />
      <main className="relative flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={
              shouldReduceMotion || !hasMountedRef.current
                ? false
                : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Subtle cinematic curtain reveal on route transitions */}
            {!shouldReduceMotion && hasMountedRef.current && (
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 0.45, ease: [0.77, 0, 0.175, 1] }}
                className="pointer-events-none fixed inset-0 z-[55] origin-top bg-[#05122B]"
              />
            )}
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <PageView />
      </RouterProvider>
    </MotionConfig>
  );
}
