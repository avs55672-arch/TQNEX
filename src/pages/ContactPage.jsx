import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '../components/Footer';
import {
  MagneticButton,
  MaskedTextReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { useRouter } from '../context/RouterContext';
import { TAQNEX_BRAND } from '../data/taqnex';

export function ContactPage() {
  const { preselectedService, clearPreselectedService } = useRouter();
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    companyName: '',
    service: preselectedService || 'Web Development',
    projectDescription: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      clearPreselectedService();
    }
  }, [preselectedService, clearPreselectedService]);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const validateClient = () => {
    const errors = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.businessEmail.trim())) {
      errors.businessEmail = 'Please provide a valid business email address.';
    }
    if (form.companyName.trim().length < 2) {
      errors.companyName = 'Please enter your company or organization name.';
    }
    if (form.service !== 'Marketing' && form.service !== 'Web Development') {
      errors.service = 'Please select Marketing or Web Development.';
    }
    if (form.projectDescription.trim().length < 15) {
      errors.projectDescription =
        'Please share at least 15 characters describing your project scope and timeline.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const clientErrors = validateClient();
    setFieldErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors && typeof payload.fieldErrors === 'object') {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error ||
            'Unable to submit your inquiry right now. Please try again or email info@taqnex.com.',
        );
        return;
      }

      setConfirmation({
        referenceId: payload.referenceId,
        message: payload.message,
      });
      setForm({
        fullName: '',
        businessEmail: '',
        companyName: '',
        service: 'Web Development',
        projectDescription: '',
      });
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Network error while sending your inquiry. Please retry or contact info@taqnex.com directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Contact Hero */}
      <section className="relative bg-[#05122B] text-white py-20 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#0E5AF2]/18 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Contact Us
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                Let&apos;s Discuss Your Next{' '}
                <span className="taqnex-gradient-dark">Web or Marketing Initiative</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              Whether you are launching a digital platform, scaling an e-commerce store, or
              expanding customer acquisition across the USA, UK, Europe, or international markets,
              our team is ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F7F9FC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Details & Official Socials */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#0A1836]/10 bg-white p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0A1836]">
                  Direct Channels
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#334155]">
                  Reach our leadership and project team directly or follow Taqnex across our
                  official channels.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#0A1836]/8">
                <a
                  href={`mailto:${TAQNEX_BRAND.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-[#0A1836]/10 bg-[#F7F9FC] p-4 transition-colors hover:border-[#0B4EDB]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FF] text-[#183574]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-[#475569]">Business Email</div>
                    <div className="font-display text-[16px] font-semibold text-[#0A1836]">
                      {TAQNEX_BRAND.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-[#0A1836]/10 bg-[#F7F9FC] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FF] text-[#183574]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-[#475569]">Office Location</div>
                    <div className="font-display text-[16px] font-semibold text-[#0A1836]">
                      {TAQNEX_BRAND.location}
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#475569]">
                      Serving clients across USA, UK, Europe &amp; global markets
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#0A1836]/8 space-y-3">
                <div className="text-[13px] font-semibold text-[#0A1836]">
                  Official Social Profiles
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={TAQNEX_BRAND.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/12 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#183574]" />
                    Facebook
                  </a>
                  <a
                    href={TAQNEX_BRAND.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/12 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#183574]" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Project Inquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0A1836]/10 bg-white p-7 sm:p-10 shadow-sm">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A1836]">
                Project Inquiry Form
              </h2>
              <p className="mt-2 text-[14.5px] text-[#334155]">
                Provide your project details below. Select either Marketing or Web Development so
                our specialists can prepare a focused response.
              </p>

              {confirmation ? (
                <div
                  role="status"
                  className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-emerald-900 font-display text-lg font-semibold">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                    <span>Inquiry Received</span>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-emerald-900">
                    {confirmation.message}
                  </p>
                  <div className="font-mono text-[13px] text-emerald-800">
                    Reference ID: {confirmation.referenceId}
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="mt-2 inline-flex items-center rounded-lg bg-[#183574] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#0E5AF2] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-700" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13.5px] font-semibold text-[#0A1836] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Alex Carter"
                        className="w-full rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-4 py-3 text-[14.5px] text-[#0A1836] placeholder:text-[#64748B] focus:border-[#0B4EDB] focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-[12.5px] text-red-700">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessEmail"
                        className="block text-[13.5px] font-semibold text-[#0A1836] mb-1.5"
                      >
                        Business Email
                      </label>
                      <input
                        id="businessEmail"
                        name="businessEmail"
                        type="email"
                        required
                        value={form.businessEmail}
                        onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-4 py-3 text-[14.5px] text-[#0A1836] placeholder:text-[#64748B] focus:border-[#0B4EDB] focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.businessEmail && (
                        <p className="mt-1 text-[12.5px] text-red-700">
                          {fieldErrors.businessEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-[13.5px] font-semibold text-[#0A1836] mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Your organization"
                        className="w-full rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-4 py-3 text-[14.5px] text-[#0A1836] placeholder:text-[#64748B] focus:border-[#0B4EDB] focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.companyName && (
                        <p className="mt-1 text-[12.5px] text-red-700">
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[13.5px] font-semibold text-[#0A1836] mb-1.5"
                      >
                        Required Service
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            service: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-4 py-3 text-[14.5px] text-[#0A1836] focus:border-[#0B4EDB] focus:bg-white focus:outline-none"
                      >
                        <option value="Web Development">Web Development</option>
                        <option value="Marketing">Marketing</option>
                      </select>
                      {fieldErrors.service && (
                        <p className="mt-1 text-[12.5px] text-red-700">{fieldErrors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-[13.5px] font-semibold text-[#0A1836] mb-1.5"
                    >
                      Project Description
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={5}
                      required
                      value={form.projectDescription}
                      onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                      placeholder="Describe your objectives, target market, and timeline..."
                      className="w-full rounded-lg border border-[#0A1836]/18 bg-[#F7F9FC] px-4 py-3 text-[14.5px] text-[#0A1836] placeholder:text-[#64748B] focus:border-[#0B4EDB] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1 text-[12.5px] text-red-700">
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#183574] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting Inquiry...
                        </>
                      ) : (
                        <>
                          Submit Project Inquiry
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
