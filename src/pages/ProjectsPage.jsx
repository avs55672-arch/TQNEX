import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PortfolioShowcaseSlider } from '../components/PortfolioShowcaseSlider';
import { MagneticButton, MaskedTextReveal, Reveal } from '../components/MotionPrimitives';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import { useRouter } from '../context/RouterContext';
import {
  DEVELOPMENT_PROJECTS,
  MARKETING_PROJECTS,
} from '../data/taqnex';

const TRACK_OPTIONS = [
  { key: 'All', label: 'All Portfolios' },
  { key: 'Development', label: '01. Web Development' },
  { key: 'Marketing', label: '02. Marketing' },
];

const DEV_FILTERS = ['All', 'E-Commerce', 'Web Platform', 'Corporate Web'];
const MARKETING_FILTERS = [
  'All',
  'Social Media',
  'SEO',
  'Google Ads',
  'Meta Ads',
  'Lead Generation',
];
const ACTIVE_MARKETING_FILTERS = MARKETING_FILTERS.filter(
  (option) =>
    option === 'All' || MARKETING_PROJECTS.some((project) => project.category === option),
);

export function ProjectsPage() {
  const { navigate, portfolioTrack, clearPortfolioTrack } = useRouter();
  const [activeTrack, setActiveTrack] = useState(portfolioTrack || 'All');
  const [devFilter, setDevFilter] = useState('All');
  const [marketingFilter, setMarketingFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (portfolioTrack) {
      setActiveTrack(portfolioTrack);
      clearPortfolioTrack();
    }
  }, [portfolioTrack, clearPortfolioTrack]);

  const handleTrackChange = (track) => {
    setActiveTrack(track);
    setDevFilter('All');
    setMarketingFilter('All');
  };

  const visibleProjects = (() => {
    if (activeTrack === 'Development') {
      return devFilter === 'All'
        ? DEVELOPMENT_PROJECTS
        : DEVELOPMENT_PROJECTS.filter((p) => p.category === devFilter);
    }
    if (activeTrack === 'Marketing') {
      return marketingFilter === 'All'
        ? MARKETING_PROJECTS
        : MARKETING_PROJECTS.filter((p) => p.category === marketingFilter);
    }
    return [...DEVELOPMENT_PROJECTS, ...MARKETING_PROJECTS];
  })();

  const sliderEyebrow =
    activeTrack === 'Development'
      ? '01 · Development Portfolio'
      : activeTrack === 'Marketing'
        ? '02 · Marketing Portfolio'
        : 'Selected Portfolio';

  const sliderTitle =
    activeTrack === 'Development'
      ? 'Websites, E-Commerce & Custom Platforms'
      : activeTrack === 'Marketing'
        ? 'SEO, Paid Media & Lead Generation Campaigns'
        : 'Drag or Step Through Live Projects';

  const filterControls =
    activeTrack === 'Development' ? (
      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#0A1836]/12 bg-white p-1">
        {DEV_FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setDevFilter(option)}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              devFilter === option
                ? 'bg-[#183574] text-white'
                : 'text-[#334155] hover:text-[#0A1836]'
            }`}
          >
            {option === 'All' ? 'All Dev' : option}
          </button>
        ))}
      </div>
    ) : activeTrack === 'Marketing' && ACTIVE_MARKETING_FILTERS.length > 2 ? (
      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#0A1836]/12 bg-white p-1">
        {ACTIVE_MARKETING_FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setMarketingFilter(option)}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              marketingFilter === option
                ? 'bg-[#183574] text-white'
                : 'text-[#334155] hover:text-[#0A1836]'
            }`}
          >
            {option === 'All' ? 'All Marketing' : option}
          </button>
        ))}
      </div>
    ) : undefined;

  return (
    <div>
      {/* Portfolio Hero */}
      <section className="bg-[#05122B] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Taqnex Portfolio · Web Development &amp; Marketing
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                Two Specialized Portfolios{' '}
                <span className="taqnex-gradient-dark">Built for Measurable Growth</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              Explore our work across Taqnex&apos;s core disciplines—custom Web Development
              platforms and Digital Marketing campaigns. Select a portfolio tab below to browse.
            </p>
          </div>

          {/* Primary Portfolio Track Switcher */}
          <div className="mt-10 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/14 bg-[#0B2048] p-1.5">
            {TRACK_OPTIONS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => handleTrackChange(option.key)}
                className={`rounded-lg px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTrack === option.key
                    ? 'bg-[#0E5AF2] text-white shadow-xs'
                    : 'text-[#DCE6F5] hover:text-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Portfolio Showcase Slider or Clean Marketing Empty State */}
      {visibleProjects.length > 0 ? (
        <PortfolioShowcaseSlider
          projects={visibleProjects}
          eyebrow={sliderEyebrow}
          title={sliderTitle}
          onSelectProject={setSelectedProject}
          headerAction={filterControls}
        />
      ) : (
        <section className="bg-[#F7F9FC] py-20 lg:py-28 border-t border-[#0D1B3F]/10">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <Reveal className="rounded-2xl border border-dashed border-[#183574]/30 bg-white p-8 sm:p-12 lg:p-14">
              <div className="max-w-2xl space-y-4">
                <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                  02 · Marketing Portfolio
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1836]">
                  Marketing Portfolio Ready for Client Campaigns
                </h2>
                <p className="text-[15.5px] leading-relaxed text-[#334155]">
                  This dedicated section is prepared for your verified SEO, Google Ads, Meta
                  campaigns, and lead generation projects. Add projects to display them here and on
                  the Marketing service page.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton
                    onClick={() => navigate('/services/marketing')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#183574] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#0E5AF2] transition-colors cursor-pointer"
                  >
                    <span>Explore Marketing Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => handleTrackChange('Development')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-5 py-3 text-[14px] font-semibold text-[#0A1836] hover:border-[#183574] hover:bg-[#EFF4FF] transition-colors cursor-pointer"
                  >
                    <span>View Web Development Projects</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
