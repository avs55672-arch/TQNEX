import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRouter } from '../context/RouterContext';
import { TAQNEX_BRAND } from '../data/taqnex';
import { MagneticButton } from './MotionPrimitives';

export function Header() {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleNav = (to) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  const isServicesActive =
    path === '/services/marketing' || path === '/services/web-development';

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#0D1B3F]/10 shadow-xs'
          : 'bg-[#F7F9FC]/88 backdrop-blur-md border-b border-[#0D1B3F]/6'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16 md:h-[76px]">
        {/* Zone 1: Official Taqnex Brand Mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="Taqnex Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-md"
        >
          <img
            src={TAQNEX_BRAND.logoLight}
            alt="Taqnex"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 hover:scale-[1.03]"
          />
        </a>

        {/* Zone 2: Center Navigation with animated layout underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#334155]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0A1836] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-sm ${
              path === '/' ? 'text-[#183574] font-semibold' : ''
            }`}
          >
            Home
            {path === '/' ? (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2]"
              />
            ) : (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            )}
          </a>

          <a
            href="/about-us"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about-us');
            }}
            className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0A1836] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-sm ${
              path === '/about-us' ? 'text-[#183574] font-semibold' : ''
            }`}
          >
            About Us
            {path === '/about-us' ? (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2]"
              />
            ) : (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            )}
          </a>

          {/* Services Dropdown — Strictly Marketing & Web Development */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`group relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0A1836] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-sm cursor-pointer ${
                isServicesActive ? 'text-[#183574] font-semibold' : ''
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#0E5AF2]' : ''
                }`}
              />
              {isServicesActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2]"
                />
              )}
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[350px]"
                >
                  <div className="rounded-xl border border-[#0A1836]/10 bg-white p-2 shadow-xl shadow-[#0A1836]/10">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('/services/marketing')}
                      className={`group w-full text-left rounded-lg p-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        path === '/services/marketing'
                          ? 'bg-[#EFF4FF] text-[#183574]'
                          : 'hover:bg-[#F7F9FC] text-[#0A1836]'
                      }`}
                    >
                      <div>
                        <div className="font-display text-[15px] font-semibold">
                          01. Marketing
                        </div>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#475569]">
                          SEO, Google Ads, Meta campaigns, and lead generation built for ROI.
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5AF2] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <div className="my-1 border-t border-[#0A1836]/6" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('/services/web-development')}
                      className={`group w-full text-left rounded-lg p-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        path === '/services/web-development'
                          ? 'bg-[#EFF4FF] text-[#183574]'
                          : 'hover:bg-[#F7F9FC] text-[#0A1836]'
                      }`}
                    >
                      <div>
                        <div className="font-display text-[15px] font-semibold">
                          02. Web Development
                        </div>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#475569]">
                          Custom sites, WordPress, Shopify, full-stack apps, and UI/UX engineering.
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5AF2] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/projects');
            }}
            className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D1B3F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-sm ${
              path === '/projects' ? 'text-[#183574] font-semibold' : ''
            }`}
          >
            Portfolio
            {path === '/projects' ? (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2]"
              />
            ) : (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            )}
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D1B3F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5AF2] rounded-sm ${
              path === '/contact' ? 'text-[#183574] font-semibold' : ''
            }`}
          >
            Contact
            {path === '/contact' ? (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2]"
              />
            ) : (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0E5AF2] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            )}
          </a>
        </nav>

        {/* Zone 3: Magnetic Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            onClick={() => handleNav('/contact')}
            className="group hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#183574] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#0E5AF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5AF2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center h-11 w-11 rounded-lg border border-[#0D1B3F]/12 bg-white text-[#0D1B3F] transition-colors hover:bg-[#EFF4FF] focus-visible:outline-2 focus-visible:outline-[#0E5AF2] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#0D1B3F]/10 bg-white px-4 py-5 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/');
                }}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  path === '/' ? 'bg-[#EFF4FF] text-[#183574] font-semibold' : 'text-[#0D1B3F] hover:bg-[#F7F9FC]'
                }`}
              >
                Home
              </a>

              <a
                href="/about-us"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/about-us');
                }}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  path === '/about-us'
                    ? 'bg-[#EFF4FF] text-[#183574] font-semibold'
                    : 'text-[#0D1B3F] hover:bg-[#F7F9FC]'
                }`}
              >
                About Us
              </a>

              <div className="rounded-lg border border-[#0D1B3F]/8 bg-[#F7F9FC] p-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesExpanded((prev) => !prev)}
                  className="flex w-full items-center justify-between px-2 py-2 text-[15px] font-semibold text-[#0D1B3F] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesExpanded ? 'rotate-180 text-[#0E5AF2]' : ''
                    }`}
                  />
                </button>
                {mobileServicesExpanded && (
                  <div className="mt-1 flex flex-col space-y-1 pl-2">
                    <a
                      href="/services/marketing"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('/services/marketing');
                      }}
                      className={`rounded-md px-3 py-2.5 text-[14px] font-medium transition-colors ${
                        path === '/services/marketing'
                          ? 'bg-white text-[#0E5AF2] font-semibold shadow-xs'
                          : 'text-[#334155] hover:bg-white'
                      }`}
                    >
                      01. Marketing
                    </a>
                    <a
                      href="/services/web-development"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('/services/web-development');
                      }}
                      className={`rounded-md px-3 py-2.5 text-[14px] font-medium transition-colors ${
                        path === '/services/web-development'
                          ? 'bg-white text-[#0E5AF2] font-semibold shadow-xs'
                          : 'text-[#334155] hover:bg-white'
                      }`}
                    >
                      02. Web Development
                    </a>
                  </div>
                )}
              </div>

              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/projects');
                }}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  path === '/projects'
                    ? 'bg-[#EFF4FF] text-[#183574] font-semibold'
                    : 'text-[#0D1B3F] hover:bg-[#F7F9FC]'
                }`}
              >
                Portfolio
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/contact');
                }}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  path === '/contact'
                    ? 'bg-[#EFF4FF] text-[#183574] font-semibold'
                    : 'text-[#0D1B3F] hover:bg-[#F7F9FC]'
                }`}
              >
                Contact
              </a>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => handleNav('/contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#183574] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] cursor-pointer"
                >
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
