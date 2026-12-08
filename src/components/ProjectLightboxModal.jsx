import { useEffect } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRouter } from '../context/RouterContext';

export function ProjectLightboxModal({
  project,
  onClose,
}) {
  const { navigate } = useRouter();

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          key="project-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          data-cursor="default"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#05122B]/65 backdrop-blur-xl px-4 py-8 sm:px-8 sm:py-12"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[760px] max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-[#0A1836]/12 bg-white shadow-[0_32px_90px_-16px_rgba(5,18,43,0.55)]"
          >
            {/* Compact Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#0A1836]/8 px-5 sm:px-6 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] sm:text-[12.5px] font-semibold text-[#0B4EDB]">
                  <span className="whitespace-nowrap">{project.category}</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#475569]">
                    <span aria-hidden="true">·</span>
                    <span>{project.serviceLine}</span>
                  </span>
                </div>
                <h3 className="mt-0.5 truncate font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#0A1836]">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project preview"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0A1836]/14 bg-[#F7F9FC] text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5AF2]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Sleek Framed Media Preview */}
            <div className="px-5 sm:px-6 pt-4">
              <div className="h-[200px] sm:h-[280px] md:h-[310px] w-full overflow-hidden rounded-xl border border-[#0A1836]/10 bg-[#EFF1F5]">
                <img
                  src={project.image}
                  alt={`${project.title} showcase preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Compact Summary & CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5">
              <p className="max-w-lg text-[14px] sm:text-[14.5px] leading-relaxed text-[#334155]">
                {project.summary}
              </p>
              {project.pdfUrl ? (
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#183574] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] whitespace-nowrap shrink-0"
                >
                  <span>Open Case Study PDF</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#183574] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] whitespace-nowrap shrink-0"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/contact', {
                      preselectedService:
                        project.discipline === 'Marketing' ? 'Marketing' : 'Web Development',
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#183574] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Similar Campaign</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
