import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Layers,
  Lock,
  MonitorSmartphone,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import {
  MagneticButton,
  MaskedTextReveal,
  ParallaxFrame,
  Reveal,
} from '../components/MotionPrimitives';
import { PortfolioShowcaseSlider } from '../components/PortfolioShowcaseSlider';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import { useRouter } from '../context/RouterContext';
import { DEVELOPMENT_PROJECTS, TAQNEX_BRAND } from '../data/taqnex';

const STACK_PREVIEWS = {
  custom: {
    tabLabel: 'Custom Websites',
    domain: 'enterprise-platform.taqnex',
    headline: 'Tailored Digital Architecture Built From First Principles',
    stack: ['JavaScript', 'React', 'Modern CSS', 'Semantic HTML'],
    description:
      'Bespoke corporate websites and high-impact brand platforms engineered without bloated templates—optimized for clarity, Core Web Vitals, and search indexing.',
    deliverables: [
      'Custom responsive design system',
      'Clean semantic markup & technical SEO readiness',
      'Fast asset delivery and accessible navigation',
    ],
  },
  wordpress: {
    tabLabel: 'WordPress & CMS',
    domain: 'editorial-cms.taqnex',
    headline: 'Maintainable Content Platforms With Bespoke Themes',
    stack: ['WordPress', 'Custom Themes', 'Custom Plugins', 'Structured CMS'],
    description:
      'Give your marketing and editorial teams effortless control over pages, case studies, and resources without sacrificing speed or brand polish.',
    deliverables: [
      'Custom-coded lightweight WordPress themes',
      'Modular page blocks for rapid campaign publishing',
      'Hardened security configuration & clean database hygiene',
    ],
  },
  shopify: {
    tabLabel: 'Shopify & E-Commerce',
    domain: 'storefront.taqnex',
    headline: 'High-Conversion Storefronts Designed for Digital Sales Growth',
    stack: ['Shopify', 'Liquid', 'Payment Gateways', 'Checkout UX'],
    description:
      'Complete e-commerce builds featuring intuitive collection merchandising, mobile-first product pages, and friction-free checkout flows.',
    deliverables: [
      'Custom Shopify storefront & bundle merchandising',
      'Trusted local and international payment gateway integration',
      'Speed optimization for mobile shoppers',
    ],
  },
  fullstack: {
    tabLabel: 'Full-Stack Apps',
    domain: 'app-engine.taqnex',
    headline: 'End-to-End Web Applications & Enterprise Software',
    stack: ['React', 'Node.js', 'Laravel', 'REST / APIs'],
    description:
      'Scalable client portals, SaaS products, and custom business applications uniting polished front-end interfaces with resilient back-end services.',
    deliverables: [
      'API design, authentication & role-based permissions',
      'Scalable database modeling and server validation',
      'Long-term maintainability and modular codebases',
    ],
  },
};

const WEB_FAQS = [
  {
    q: 'What web development platforms and technologies does Taqnex specialize in?',
    a: 'Our engineering team delivers custom websites and full-stack applications using React, Node.js, and Laravel, alongside bespoke WordPress CMS builds and high-converting Shopify e-commerce stores.',
  },
  {
    q: 'Are Taqnex websites built to be mobile-responsive and SEO-ready?',
    a: 'Yes. Every interface is engineered mobile-first across small phones, tablets, laptops, and wide desktop displays, with semantic HTML hierarchy, fast load performance, and technical SEO baked in.',
  },
  {
    q: 'Can you redesign an existing website while preserving our brand identity?',
    a: 'Yes. We frequently modernize legacy corporate websites and e-commerce stores—retaining verified brand recognition while transforming UX, performance, security, and conversion clarity.',
  },
  {
    q: 'Do you support websites after launch?',
    a: 'Yes. As a long-term growth partner, we support post-launch feature expansions, security updates, speed optimization, and integration with your marketing campaigns.',
  },
];

export function WebDevelopmentPage() {
  const { navigate } = useRouter();
  const [activeStack, setActiveStack] = useState('custom');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const currentPreview = STACK_PREVIEWS[activeStack];

  return (
    <div>
      {/* 1. WEB DEVELOPMENT HERO */}
      <section className="relative bg-[#05122B] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-0 h-[460px] w-[460px] rounded-full bg-[#0E5AF2]/18 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              02 · Service — Web Development
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                Scalable, High-Performance Web Engineering Built for{' '}
                <span className="taqnex-gradient-dark">Global Business</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              Taqnex engineers fast, secure, responsive websites, custom full-stack applications,
              WordPress CMS platforms, and Shopify e-commerce stores designed to convert
              international visitors into customers.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={() => navigate('/contact', { preselectedService: 'Web Development' })}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                <span>Start Your Web Project</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Explore Live Projects</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ParallaxFrame offset={24}>
              <div className="group overflow-hidden rounded-2xl border border-white/15 bg-[#0B2048] shadow-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.webEngineering}
                    alt="Taqnex modular full-stack web engineering architecture"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#DCE6F5]">
                  <span>Custom Web · WordPress · Shopify · React &amp; Node.js</span>
                  <span className="font-mono text-[#7CC0FF]">Security &amp; Speed First</span>
                </div>
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#0A1836]/8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Engineering Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance">
              Technology Should Work for Your Business, Not Slow It Down
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-[16px] leading-relaxed text-[#334155]">
            <p>
              Your website is often the primary commercial touchpoint for international buyers.
              Slow load times, broken mobile layouts, or generic templates undermine credibility
              before a conversation ever begins.
            </p>
            <p>
              Our engineering and UI/UX teams collaborate closely to build digital products that
              unite refined visual presentation with clean, maintainable code, high Core Web Vitals
              performance, and built-in SEO foundations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE BROWSER ARCHITECTURE PREVIEW */}
      <section className="bg-[#F7F9FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Architecture Explorer
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
                Select the Right Foundation for Your Platform
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.keys(STACK_PREVIEWS).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveStack(tab)}
                  className={`rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeStack === tab
                      ? 'bg-[#183574] text-white'
                      : 'bg-white border border-[#0A1836]/12 text-[#334155] hover:text-[#0A1836]'
                  }`}
                >
                  {STACK_PREVIEWS[tab].tabLabel}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Interactive Browser Window Mockup */}
          <div className="overflow-hidden rounded-2xl border border-[#0A1836]/12 bg-white shadow-lg shadow-[#0A1836]/6">
            <div className="flex items-center justify-between gap-4 border-b border-[#0A1836]/10 bg-[#EFF1F5] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#CBD5E1]" />
                <span className="h-3 w-3 rounded-full bg-[#CBD5E1]" />
                <span className="h-3 w-3 rounded-full bg-[#CBD5E1]" />
              </div>
              <div className="rounded-md bg-white px-4 py-1 text-[12px] font-mono text-[#334155] border border-[#0A1836]/10 truncate max-w-xs sm:max-w-md">
                https://{currentPreview.domain}
              </div>
              <span className="hidden sm:inline text-[12px] font-medium text-[#475569]">
                Taqnex Engineering Spec
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="text-[12.5px] font-semibold text-[#0B4EDB]">
                  {currentPreview.tabLabel}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A1836]">
                  {currentPreview.headline}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#334155]">
                  {currentPreview.description}
                </p>
                <div className="space-y-2.5 pt-1">
                  {currentPreview.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#0A1836]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4EDB]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#0A1836]/10 bg-[#05122B] p-6 text-white space-y-5">
                <div className="font-mono text-[12px] text-[#7CC0FF]">Core Technology Layer</div>
                <div className="grid grid-cols-2 gap-3">
                  {currentPreview.stack.map((tech) => (
                    <div
                      key={tech}
                      className="rounded-lg border border-white/12 bg-[#0B2048] px-3.5 py-3 font-mono text-[13px] text-[#DCE6F5]"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact', { preselectedService: 'Web Development' })}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E5AF2] px-4 py-3 text-[13.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                >
                  Request {currentPreview.tabLabel} Scope
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3–10. EIGHT COMPREHENSIVE WEB CAPABILITY BLOCKS */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#0A1836]/8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Full-Spectrum Web Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
              Every Layer From Interface Craft to Infrastructure Security
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Code2,
                title: 'Custom Website Development',
                body: 'Tailored architectures coded for brand differentiation, clean SEO hierarchy, and conversion speed.',
              },
              {
                icon: Layers,
                title: 'WordPress & CMS Development',
                body: 'Custom themes, bespoke plugins, and structured editorial workflows your team can update effortlessly.',
              },
              {
                icon: ShoppingBag,
                title: 'Shopify & E-Commerce',
                body: 'High-converting online stores with secure payment gateways, merchandising logic, and mobile checkout flow.',
              },
              {
                icon: Code2,
                title: 'Full-Stack Web Development',
                body: 'End-to-end applications built with React, Node.js, and Laravel for complex business workflows.',
              },
              {
                icon: MonitorSmartphone,
                title: 'Responsive Website Design',
                body: 'Fluid layouts rigorously verified from 320px smartphones to 1920px+ widescreen monitors.',
              },
              {
                icon: Layers,
                title: 'UI/UX Design',
                body: 'Clear user journeys, editorial typography, and intuitive interaction design that builds visitor trust.',
              },
              {
                icon: Zap,
                title: 'Performance & Optimization',
                body: 'Lean bundles, optimized media delivery, and Core Web Vitals tuning for fast initial loads.',
              },
              {
                icon: Lock,
                title: 'Security & Scalability',
                body: 'Validated inputs, secure authentication patterns, and clean codebases engineered to grow with traffic.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="h-full rounded-xl border border-[#0A1836]/10 bg-[#F7F9FC] p-6 space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#0A1836]/10 text-[#183574]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-[17px] font-semibold text-[#0A1836]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#334155]">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WEB DEVELOPMENT PORTFOLIO SHOWCASE */}
      <PortfolioShowcaseSlider
        projects={DEVELOPMENT_PROJECTS}
        eyebrow="Web Development Portfolio"
        title="Live Platforms & Storefronts Built by Taqnex"
        onSelectProject={setSelectedProject}
        headerAction={
          <MagneticButton
            onClick={() => navigate('/projects', { portfolioTrack: 'Development' })}
            className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/18 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>All Development Projects</span>
            <ArrowRight className="h-4 w-4 text-[#0B4EDB]" />
          </MagneticButton>
        }
      />

      {/* 11 & 12. DEVELOPMENT PROCESS & WHY CHOOSE TAQNEX */}
      <section className="bg-[#05122B] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Development Process
            </p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Predictable Engineering Milestones
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {[
                ['01', 'Technical Discovery & Architecture', 'Define requirements, integrations, CMS/commerce structure, and sitemap.'],
                ['02', 'UI/UX Prototyping & Design System', 'Craft responsive layouts, typography hierarchy, and interactive user flows.'],
                ['03', 'Full-Stack Engineering & QA', 'Build clean front-end and back-end modules tested across browsers and devices.'],
                ['04', 'Launch, Monitoring & Iteration', 'Deploy cleanly with analytics, search indexing, and ongoing performance tuning.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="py-4 flex gap-4">
                  <span className="font-mono text-[13px] text-[#7CC0FF] pt-0.5">{num}</span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-[14px] text-[#DCE6F5]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Why Choose Taqnex for Web Development
            </p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Built for Conversion, Search Visibility, and Scale
            </h2>
            <div className="space-y-4">
              {[
                '8+ years and 500+ delivered projects across e-commerce, B2B engineering, finance, healthcare, and education.',
                'SEO-aware architecture built into headings, metadata, speed, and structure from day one.',
                'Zero rigid templates—every layout adapts thoughtfully across 320px mobile to 1920px+ desktop.',
                'Unified Web + Marketing team so your new website launches ready for search and paid acquisition.',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0B2048] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#7CC0FF]" />
                  <p className="text-[14.5px] leading-relaxed text-[#DCE6F5]">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 13. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center pb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1836]">
              Web Development Questions Answered
            </h2>
          </Reveal>

          <div className="divide-y divide-[#0A1836]/10 border-y border-[#0A1836]/10">
            {WEB_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left cursor-pointer"
                  >
                    <span className="font-display text-[17px] font-semibold text-[#0A1836]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#183574] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2 pb-2 text-[15px] leading-relaxed text-[#334155]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. CONTACT CTA */}
      <section className="bg-[#071A3E] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Planning a New Website or Web Application?
            </h2>
            <p className="text-[15px] text-[#DCE6F5]">
              Share your requirements with our engineering team to receive a tailored technical
              roadmap.
            </p>
          </div>
          <MagneticButton
            onClick={() => navigate('/contact', { preselectedService: 'Web Development' })}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Discuss Web Development</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
