import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WORKING_PROCESS } from '../data/taqnex';
import { MagneticButton, MaskedTextReveal, Reveal } from './MotionPrimitives';

export function ProcessSection({ dark = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = WORKING_PROCESS[activeIndex];

  const selectStage = (idx) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      className={
        dark
          ? 'bg-[#05122B] text-white py-20 lg:py-28 overflow-hidden'
          : 'bg-white text-[#0A1836] py-20 lg:py-28 border-t border-[#0D1B3F]/10 overflow-hidden'
      }
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b ${
            dark ? 'border-white/14' : 'border-[#0D1B3F]/10'
          }`}
        >
          <div className="max-w-2xl space-y-2.5">
            <Reveal>
              <p
                className={`text-[13px] font-semibold tracking-wide ${
                  dark ? 'text-[#7CC0FF]' : 'text-[#0B4EDB]'
                }`}
              >
                Our Working Process
              </p>
            </Reveal>
            <MaskedTextReveal>
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-balance leading-[1.14] ${
                  dark ? 'text-white' : 'text-[#0A1836]'
                }`}
              >
                Four Disciplined Stages From Strategy to Sustainable Scale
              </h2>
            </MaskedTextReveal>
          </div>
          <p
            className={`max-w-md text-[15.5px] leading-relaxed ${
              dark ? 'text-[#DCE6F5]' : 'text-[#334155]'
            }`}
          >
            Every engagement follows a transparent four-stage workflow designed to eliminate guesswork
            and connect engineering directly to commercial performance.
          </p>
        </div>

        {/* Full-Width Interactive Sliding Stage Showcase */}
        <div
          className={`mt-10 rounded-2xl border p-6 sm:p-10 lg:p-12 overflow-hidden ${
            dark
              ? 'border-white/14 bg-[#081736]'
              : 'border-[#0D1B3F]/10 bg-[#F7F9FC]'
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-4 pb-8 border-b ${
              dark ? 'border-white/12' : 'border-[#0D1B3F]/10'
            }`}
          >
            <div className="flex flex-wrap gap-2">
              {WORKING_PROCESS.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => selectStage(idx)}
                    className={`rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      dark
                        ? isActive
                          ? 'bg-[#0E5AF2] text-white shadow-xs'
                          : 'bg-[#0B2048] text-[#DCE6F5] hover:text-white border border-white/10'
                        : isActive
                          ? 'bg-[#183574] text-white shadow-xs'
                          : 'bg-white border border-[#0D1B3F]/12 text-[#334155] hover:text-[#0A1836] hover:border-[#183574]/30'
                    }`}
                  >
                    <span className="font-mono mr-2 opacity-80">{stage.number}</span>
                    {stage.title}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <MagneticButton
                ariaLabel="Previous process stage"
                disabled={activeIndex === 0}
                onClick={() => selectStage(activeIndex - 1)}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-35 cursor-pointer ${
                  dark
                    ? 'border-white/18 bg-[#0B2048] text-white hover:border-[#7CC0FF]'
                    : 'border-[#0D1B3F]/14 bg-white text-[#0A1836] hover:border-[#183574]'
                }`}
              >
                <ArrowLeft className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                ariaLabel="Next process stage"
                disabled={activeIndex === WORKING_PROCESS.length - 1}
                onClick={() => selectStage(activeIndex + 1)}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-35 cursor-pointer ${
                  dark
                    ? 'border-white/18 bg-[#0B2048] text-white hover:border-[#7CC0FF]'
                    : 'border-[#0D1B3F]/14 bg-white text-[#0A1836] hover:border-[#183574]'
                }`}
              >
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="pt-8 min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeStage.number}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: direction > 0 ? 36 : -36 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: 0, x: direction > 0 ? -36 : 36 }
                }
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div
                    className={`font-mono text-[14px] font-medium tabular-nums ${
                      dark ? 'text-[#7CC0FF]' : 'text-[#0B4EDB]'
                    }`}
                  >
                    Stage {activeStage.number} / 04
                  </div>
                  <h3
                    className={`font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight ${
                      dark ? 'text-white' : 'text-[#0A1836]'
                    }`}
                  >
                    {activeStage.title}
                  </h3>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p
                    className={`text-[18px] font-semibold leading-relaxed ${
                      dark ? 'text-white' : 'text-[#0A1836]'
                    }`}
                  >
                    {activeStage.summary}
                  </p>
                  <p
                    className={`text-[15.5px] leading-relaxed ${
                      dark ? 'text-[#DCE6F5]' : 'text-[#334155]'
                    }`}
                  >
                    {activeStage.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
