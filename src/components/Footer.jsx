import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { TAQNEX_BRAND } from '../data/taqnex';
import { MagneticButton } from './MotionPrimitives';

export function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.3-.04-1.31-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="bg-[#05122B] text-white border-t border-white/12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-14 border-b border-white/14">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="Taqnex Home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7CC0FF] rounded-sm"
            >
              <img
                src={TAQNEX_BRAND.logoDark}
                alt="Taqnex"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#DCE6F5]">
              Your Partner in Digital Transformation. At Taqnex, we combine technology, creativity,
              and data-driven marketing to help international businesses build stronger digital
              experiences and achieve measurable growth.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={TAQNEX_BRAND.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Taqnex Official Facebook Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/18 bg-white/8 text-white transition-colors hover:border-[#7CC0FF] hover:bg-[#0E5AF2] focus-visible:outline-2 focus-visible:outline-[#7CC0FF]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={TAQNEX_BRAND.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Taqnex Official Instagram Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/18 bg-white/8 text-white transition-colors hover:border-[#7CC0FF] hover:bg-[#0E5AF2] focus-visible:outline-2 focus-visible:outline-[#7CC0FF]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-[14px] font-semibold tracking-wide text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCE6F5]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="hover:text-[#7CC0FF] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about-us');
                  }}
                  className="hover:text-[#7CC0FF] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/projects');
                  }}
                  className="hover:text-[#7CC0FF] transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="hover:text-[#7CC0FF] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services — Strictly Marketing & Web Development */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[14px] font-semibold tracking-wide text-white">
              Core Services
            </h3>
            <ul className="space-y-3 text-[14px] text-[#DCE6F5]">
              <li>
                <a
                  href="/services/marketing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/marketing');
                  }}
                  className="group inline-flex items-center gap-1.5 font-medium text-white hover:text-[#7CC0FF] transition-colors"
                >
                  <span>01. Marketing</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7CC0FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-0.5 text-[12.5px] text-[#A8B9D4]">
                  SEO, Google Ads, Meta campaigns &amp; lead generation
                </p>
              </li>
              <li>
                <a
                  href="/services/web-development"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services/web-development');
                  }}
                  className="group inline-flex items-center gap-1.5 font-medium text-white hover:text-[#7CC0FF] transition-colors"
                >
                  <span>02. Web Development</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7CC0FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-0.5 text-[12.5px] text-[#A8B9D4]">
                  Custom web apps, WordPress, Shopify &amp; UI/UX engineering
                </p>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[14px] font-semibold tracking-wide text-white">
              Direct Contact
            </h3>
            <div className="space-y-3 text-[14px] text-[#DCE6F5]">
              <a
                href={`mailto:${TAQNEX_BRAND.email}`}
                className="flex items-center gap-2.5 hover:text-[#7CC0FF] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#7CC0FF]" />
                <span>{TAQNEX_BRAND.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC0FF]" />
                <span>{TAQNEX_BRAND.location}</span>
              </div>
            </div>
            <div className="pt-2">
              <MagneticButton
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#A8B9D4]">
          <p>&copy; {new Date().getFullYear()} Taqnex. All rights reserved.</p>
          <p>Serving international businesses across the USA, UK, Europe &amp; global markets.</p>
        </div>
      </div>
    </footer>
  );
}
