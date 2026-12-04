import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import {
  CONTACT_SERVICE_CATEGORIES,
  PRIMARY_REQUIREMENT_OPTIONS,
  type ContactTrackSlug,
  type PrimaryRequirementOption,
} from './contactServiceMapping';
import {
  CONTACT_FINE_POINTER_ARROW_HOVER,
  CONTACT_TIMING,
  getContactSettleVariants,
  useContactMotionTier,
  useContactReducedMotion,
} from './contactMotion';

export interface ContactFormState {
  name: string;
  email: string;
  company: string;
  scope: PrimaryRequirementOption;
  customRequirement: string;
  goals: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  customRequirement?: string;
  goals?: string;
}

export type ContactSubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; submittedTrackTitle: string }
  | { status: 'error'; reason: 'pre-dispatch' | 'not-configured' }
  | { status: 'rate-limited'; retryAfterSeconds?: number }
  | { status: 'delivery-unknown' };

export interface OpenProjectBriefProps {
  selectedTrack: ContactTrackSlug;
  formState: ContactFormState;
  errors: ContactFormErrors;
  honeypot: string;
  submissionState: ContactSubmissionState;
  onTrackChange: (track: ContactTrackSlug) => void;
  onFieldChange: <K extends keyof ContactFormState>(field: K, value: ContactFormState[K]) => void;
  onHoneypotChange: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

const UNDERLINE_FIELD_BASE =
  'w-full min-h-[52px] bg-transparent border-0 border-b-[1.5px] px-0 py-3 text-base sm:text-[1.0625rem] text-[#292524] placeholder:text-[#78716C] transition-[border-color] duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] rounded-[2px]';

const getFieldBorderClass = (hasError: boolean): string =>
  hasError
    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
    : 'border-[#79543A]/60 hover:border-[#292524] focus:border-[#B45309]';

/**
 * The Responsive Writing Line — non-interactive CSS-only focus underline (`200ms`).
 * Never uses React focus state, never alters field geometry, and preserves crimson on invalid fields.
 */
const WritingLine: React.FC<{ hasError?: boolean }> = ({ hasError = false }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 group-focus-within:scale-x-100 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
      hasError ? 'bg-[#B91C1C]' : 'bg-[#B45309]'
    }`}
  />
);

export const OpenProjectBrief: React.FC<OpenProjectBriefProps> = ({
  selectedTrack,
  formState,
  errors,
  honeypot,
  submissionState,
  onTrackChange,
  onFieldChange,
  onHoneypotChange,
  onSubmit,
  onReset,
}) => {
  const reducedMotion = useContactReducedMotion();
  const motionTier = useContactMotionTier();
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const formHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const prevStatusRef = useRef<ContactSubmissionState['status']>(submissionState.status);

  useEffect(() => {
    const prevStatus = prevStatusRef.current;
    prevStatusRef.current = submissionState.status;

    if (submissionState.status === 'success' && prevStatus !== 'success') {
      successHeadingRef.current?.focus();
    } else if (submissionState.status === 'idle' && prevStatus === 'success') {
      formHeadingRef.current?.focus();
    }
  }, [submissionState.status]);

  const acknowledgementVariants = getContactSettleVariants({
    staticMode: reducedMotion,
    y:
      motionTier === 'mobile'
        ? CONTACT_TIMING.acknowledgement.yMobile
        : CONTACT_TIMING.acknowledgement.yDesktop,
    duration:
      motionTier === 'mobile'
        ? CONTACT_TIMING.acknowledgement.durationMobile
        : CONTACT_TIMING.acknowledgement.durationDesktop,
  });

  if (submissionState.status === 'success') {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        variants={acknowledgementVariants}
        initial={reducedMotion ? false : 'hidden'}
        animate="visible"
        className="pt-8 sm:pt-10 pb-6 border-t border-[#DED4C4]"
      >
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
          INQUIRY SUBMITTED
        </p>

        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4.2vw,4rem)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="block text-[#292524]">Thank you for</span>
          <span className="block text-[#B45309]">starting the conversation.</span>
        </h2>

        <p className="mt-5 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-xl">
          We look forward to discussing your project.
        </p>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-[#DED4C4]">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[48px] items-center justify-center px-7 py-3 rounded-[4px] bg-[#292524] hover:bg-[#1C1917] text-white text-sm sm:text-base font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB]"
          >
            Send another message
          </button>
        </div>
      </motion.div>
    );
  }

  const isSubmitting = submissionState.status === 'submitting';
  const showRetryLabel =
    submissionState.status === 'error' && submissionState.reason === 'pre-dispatch';

  return (
    <div>
      {/* Editorial Form Introduction */}
      <div className="mb-8 sm:mb-10">
        <h2
          id="open-project-brief-heading"
          ref={formHeadingRef}
          tabIndex={-1}
          className="font-bold tracking-[-0.025em] leading-[1.1] text-[#292524] text-[clamp(1.75rem,3.4vw,3.25rem)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EB] rounded-[2px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Tell us about your project.
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#57534E]">
          Fields marked * are required.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-8">
        {/* 1. Native Service Category Selection */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
          >
            How can we help?
          </label>
          <div className="relative group">
            <select
              id="contact-service"
              name="service_category"
              value={selectedTrack}
              onChange={(e) => onTrackChange(e.target.value as ContactTrackSlug)}
              className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(false)} pr-2 cursor-pointer`}
            >
              {CONTACT_SERVICE_CATEGORIES.map((category) => (
                <option key={category.slug} value={category.slug} className="bg-[#FFFCF7] text-[#292524]">
                  {category.title}
                </option>
              ))}
            </select>
            <WritingLine />
          </div>
        </div>

        {/* 2. Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
            >
              Your name *
            </label>
            <div className="relative group">
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formState.name}
                onChange={(e) => onFieldChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(Boolean(errors.name))}`}
              />
              <WritingLine hasError={Boolean(errors.name)} />
            </div>
            {errors.name && (
              <p id="contact-name-error" role="alert" className="mt-2 text-sm font-medium text-[#B91C1C]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
            >
              Email address *
            </label>
            <div className="relative group">
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formState.email}
                onChange={(e) => onFieldChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(Boolean(errors.email))}`}
              />
              <WritingLine hasError={Boolean(errors.email)} />
            </div>
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-2 text-sm font-medium text-[#B91C1C]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* 3. Company & Primary Requirement */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
            >
              Company / Business name (optional)
            </label>
            <div className="relative group">
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={formState.company}
                onChange={(e) => onFieldChange('company', e.target.value)}
                className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(false)}`}
              />
              <WritingLine />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-scope"
              className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
            >
              Primary requirement
            </label>
            <div className="relative group">
              <select
                id="contact-scope"
                name="primary_requirement"
                value={formState.scope}
                onChange={(e) =>
                  onFieldChange('scope', e.target.value as PrimaryRequirementOption)
                }
                className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(false)} pr-2 cursor-pointer`}
              >
                {PRIMARY_REQUIREMENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#FFFCF7] text-[#292524]">
                    {option}
                  </option>
                ))}
              </select>
              <WritingLine />
            </div>
          </div>
        </div>

        {/* 4. Conditional Other Requirement */}
        {formState.scope === 'Other' && (
          <div>
            <label
              htmlFor="contact-custom-requirement"
              className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
            >
              Tell us what you need *
            </label>
            <div className="relative group">
              <input
                id="contact-custom-requirement"
                name="custom_requirement"
                type="text"
                required
                value={formState.customRequirement}
                onChange={(e) => onFieldChange('customRequirement', e.target.value)}
                aria-invalid={Boolean(errors.customRequirement)}
                aria-describedby={
                  errors.customRequirement ? 'contact-custom-requirement-error' : undefined
                }
                className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(
                  Boolean(errors.customRequirement)
                )}`}
              />
              <WritingLine hasError={Boolean(errors.customRequirement)} />
            </div>
            {errors.customRequirement && (
              <p
                id="contact-custom-requirement-error"
                role="alert"
                className="mt-2 text-sm font-medium text-[#B91C1C]"
              >
                {errors.customRequirement}
              </p>
            )}
          </div>
        )}

        {/* 5. Project Description */}
        <div>
          <label
            htmlFor="contact-goals"
            className="block text-sm sm:text-base font-semibold text-[#292524] mb-1.5"
          >
            Tell us about your project *
          </label>
          <div className="relative group">
            <textarea
              id="contact-goals"
              name="project_details"
              rows={4}
              required
              placeholder="Your idea, goals or challenges..."
              value={formState.goals}
              onChange={(e) => onFieldChange('goals', e.target.value)}
              aria-invalid={Boolean(errors.goals)}
              aria-describedby={errors.goals ? 'contact-goals-error' : undefined}
              className={`${UNDERLINE_FIELD_BASE} ${getFieldBorderClass(
                Boolean(errors.goals)
              )} min-h-[140px] resize-y leading-relaxed block`}
            />
            <WritingLine hasError={Boolean(errors.goals)} />
          </div>
          {errors.goals && (
            <p id="contact-goals-error" role="alert" className="mt-2 text-sm font-medium text-[#B91C1C]">
              {errors.goals}
            </p>
          )}
        </div>

        {/* Hidden Spam Protection Honeypot Field (Off-Screen) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-9999px',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
          }}
        >
          <label htmlFor="contact-website-url">Website</label>
          <input
            type="text"
            id="contact-website-url"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => onHoneypotChange(e.target.value)}
          />
        </div>

        {/* Inline Persistent Submission Feedback (Confirmed Failure / Uncertain / Rate-Limited) */}
        {submissionState.status === 'error' && (
          <div
            role="alert"
            className="border-l-2 border-[#B91C1C] pl-4 py-1 space-y-1"
          >
            <p className="text-base font-semibold text-[#292524]">
              Your inquiry could not be submitted.
            </p>
            {submissionState.reason === 'not-configured' ? (
              <p className="text-sm sm:text-base text-[#57534E]">
                Your details are still here. Please contact us directly at{' '}
                <a
                  href="mailto:info@bwise.lk"
                  className="font-semibold text-[#B45309] underline underline-offset-4 hover:text-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] rounded-[2px]"
                >
                  info@bwise.lk
                </a>
                .
              </p>
            ) : (
              <p className="text-sm sm:text-base text-[#57534E]">
                Your details are still here. Please try again.
              </p>
            )}
          </div>
        )}

        {submissionState.status === 'delivery-unknown' && (
          <div
            role="alert"
            className="border-l-2 border-[#B45309] pl-4 py-1 space-y-1"
          >
            <p className="text-base font-semibold text-[#292524]">
              We couldn&apos;t confirm your submission.
            </p>
            <p className="text-sm sm:text-base text-[#57534E]">
              Your inquiry may already have been sent. Please contact us at{' '}
              <a
                href="mailto:info@bwise.lk"
                className="font-semibold text-[#B45309] underline underline-offset-4 hover:text-[#292524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] rounded-[2px]"
              >
                info@bwise.lk
              </a>{' '}
              before submitting it again to avoid duplicate messages.
            </p>
          </div>
        )}

        {submissionState.status === 'rate-limited' && (
          <div
            role="alert"
            className="border-l-2 border-[#B45309] pl-4 py-1 space-y-1"
          >
            <p className="text-base font-semibold text-[#292524]">
              Please wait a moment before trying again.
            </p>
            <p className="text-sm sm:text-base text-[#57534E]">
              Your entered details have been preserved.
              {submissionState.retryAfterSeconds && submissionState.retryAfterSeconds > 0
                ? ` Please wait about ${submissionState.retryAfterSeconds} seconds before trying again.`
                : ''}
            </p>
          </div>
        )}

        {/* 6. Editorial Solid Charcoal Submit Action & Pending Status */}
        <div className="pt-2 space-y-3">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="group inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-3 px-8 py-3.5 rounded-[4px] bg-[#292524] hover:bg-[#1C1917] disabled:opacity-75 disabled:cursor-not-allowed text-white text-base sm:text-lg font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB]"
          >
            {isSubmitting ? (
              <>
                <Loader2
                  className="w-5 h-5 animate-spin motion-reduce:animate-none text-[#FFB800]"
                  aria-hidden="true"
                />
                <span>Sending your inquiry…</span>
              </>
            ) : (
              <>
                <span>{showRetryLabel ? 'Try again' : 'Send your inquiry'}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={`w-5 h-5 text-[#FFB800] ${CONTACT_FINE_POINTER_ARROW_HOVER}`}
                />
              </>
            )}
          </button>

          {isSubmitting && (
            <p role="status" aria-live="polite" className="text-sm text-[#57534E]">
              Please keep this page open while we submit your message.
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
