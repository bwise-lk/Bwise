import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ContactClosingSection } from '../components/contact/ContactClosingSection';
import { ContactCorrespondence } from '../components/contact/ContactCorrespondence';
import {
  CONTACT_TIMING,
  getContactSettleVariants,
  useContactMotionTier,
  useContactReducedMotion,
} from '../components/contact/contactMotion';
import { ConversationTable } from '../components/contact/ConversationTable';
import {
  CATEGORY_DEFAULT_REQUIREMENTS,
  CONTACT_SERVICE_CATEGORIES,
  resolveContactServiceIntent,
  type ContactTrackSlug,
} from '../components/contact/contactServiceMapping';
import {
  OpenProjectBrief,
  type ContactFormErrors,
  type ContactFormState,
  type ContactSubmissionState,
} from '../components/contact/OpenProjectBrief';
import { HiveCornerDecorations } from '../components/layout/HiveCornerDecorations';
import { sendFormEmail } from '../utils/sendEmail';
import {
  buildInquiryEmailHTML,
  buildInquiryAutoReplyHTML,
} from '../utils/emailTemplates';

const BASIC_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_PAGE_TITLE = "Contact Bwise | Let's Discuss Your Project";
const CONTACT_PAGE_DESCRIPTION =
  'Contact Bwise, a software development and digital marketing agency based in Jaffna, Sri Lanka, to discuss your next project.';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const initialIntentRef = useRef(resolveContactServiceIntent(serviceParam));
  const reducedMotion = useContactReducedMotion();
  const motionTier = useContactMotionTier();
  const staticOpening = reducedMotion || motionTier === 'mobile';

  const openingPhrase2Variants = getContactSettleVariants({
    staticMode: staticOpening,
    y: CONTACT_TIMING.opening.phrase2Y,
    duration: CONTACT_TIMING.opening.phrase2Duration,
  });

  const openingDescVariants = getContactSettleVariants({
    staticMode: staticOpening,
    y: CONTACT_TIMING.opening.descriptionY,
    duration: CONTACT_TIMING.opening.descriptionDuration,
  });

  const [selectedTrack, setSelectedTrack] = useState<ContactTrackSlug>(
    initialIntentRef.current.trackSlug
  );
  const [submissionState, setSubmissionState] = useState<ContactSubmissionState>({
    status: 'idle',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const mountedAtRef = useRef<number>(Date.now());
  const isMountedRef = useRef(true);
  const inFlightRef = useRef(false);
  const submissionSeqRef = useRef(0);
  const hasEditedCategoryRef = useRef(false);
  const hasEditedRequirementRef = useRef(false);
  const lastAppliedServiceParamRef = useRef<string | null>(serviceParam);

  const [formState, setFormState] = useState<ContactFormState>({
    name: '',
    email: '',
    company: '',
    scope: initialIntentRef.current.scope,
    customRequirement: initialIntentRef.current.customRequirement,
    goals: '',
  });

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute('content') ?? null;

    document.title = CONTACT_PAGE_TITLE;
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', CONTACT_PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionMeta && previousDescription !== null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
    };
  }, []);

  // Apply recognized incoming `?service=` changes while ContactPage remains mounted,
  // only updating untouched selection fields and never altering an in-flight submission.
  useEffect(() => {
    if (serviceParam === lastAppliedServiceParamRef.current || inFlightRef.current) return;
    lastAppliedServiceParamRef.current = serviceParam;

    const nextIntent = resolveContactServiceIntent(serviceParam);
    if (!nextIntent.matched) return;

    if (!hasEditedCategoryRef.current) {
      setSelectedTrack(nextIntent.trackSlug);
    }
    if (!hasEditedRequirementRef.current) {
      setFormState((prev) => ({
        ...prev,
        scope: nextIntent.scope,
        customRequirement: nextIntent.customRequirement,
      }));
    }
  }, [serviceParam]);

  const activeTrackObj =
    CONTACT_SERVICE_CATEGORIES.find((t) => t.slug === selectedTrack) ||
    CONTACT_SERVICE_CATEGORIES[0];

  const handleTrackChange = (nextTrack: ContactTrackSlug) => {
    hasEditedCategoryRef.current = true;
    setSelectedTrack(nextTrack);

    if (!hasEditedRequirementRef.current) {
      setFormState((prev) => ({
        ...prev,
        scope: CATEGORY_DEFAULT_REQUIREMENTS[nextTrack],
        customRequirement: '',
      }));
      setErrors((prev) => ({ ...prev, customRequirement: undefined }));
    }
  };

  const handleFieldChange = <K extends keyof ContactFormState>(
    field: K,
    value: ContactFormState[K]
  ) => {
    if (field === 'scope' || field === 'customRequirement') {
      hasEditedRequirementRef.current = true;
    }

    setFormState((prev) => ({ ...prev, [field]: value }));

    if (field === 'name' || field === 'email' || field === 'customRequirement' || field === 'goals') {
      const errorKey: keyof ContactFormErrors = field;
      setErrors((prev) => (prev[errorKey] ? { ...prev, [errorKey]: undefined } : prev));
    }
    if (field === 'scope' && value !== 'Other') {
      setErrors((prev) => (prev.customRequirement ? { ...prev, customRequirement: undefined } : prev));
    }
  };

  const validateForm = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const trimmedEmail = formState.email.trim();
    if (!trimmedEmail || !BASIC_EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.scope === 'Other' && !formState.customRequirement.trim()) {
      nextErrors.customRequirement = 'Please specify your requirement.';
    }
    if (!formState.goals.trim()) {
      nextErrors.goals = 'Please share a few details about your project.';
    }
    return nextErrors;
  };

  const focusFirstInvalidField = (nextErrors: ContactFormErrors) => {
    const order: Array<[keyof ContactFormErrors, string]> = [
      ['name', 'contact-name'],
      ['email', 'contact-email'],
      ['customRequirement', 'contact-custom-requirement'],
      ['goals', 'contact-goals'],
    ];
    for (const [key, id] of order) {
      if (nextErrors[key]) {
        const el = document.getElementById(id);
        if (el) el.focus();
        break;
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Synchronous guard prevents rapid double-clicks / repeated Enter presses before next render.
    if (inFlightRef.current) return;

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    inFlightRef.current = true;
    const seq = ++submissionSeqRef.current;
    setErrors({});
    setSubmissionState({ status: 'submitting' });

    // Capture a single immutable snapshot before dispatch.
    const capturedTrackTitle = activeTrackObj.title;
    const effectiveRequirement =
      formState.scope === 'Other' && formState.customRequirement.trim()
        ? `Other — ${formState.customRequirement.trim()}`
        : formState.scope;

    const inquiryData = {
      serviceCategory: capturedTrackTitle,
      name: formState.name.trim(),
      email: formState.email.trim(),
      companyName: formState.company.trim(),
      primaryRequirement: effectiveRequirement,
      projectDetails: formState.goals.trim(),
    };

    try {
      const result = await sendFormEmail(
        {
          // Company notification template variables
          email_subject: `New ${capturedTrackTitle} Inquiry: ${inquiryData.name}`,
          email_html: buildInquiryEmailHTML(inquiryData),

          // Shared routing & fallback variables
          form_type: `${capturedTrackTitle} Inquiry`,
          user_name: inquiryData.name,
          user_email: inquiryData.email,
          reply_summary: `Thank you for reaching out to BWise regarding ${capturedTrackTitle} (${effectiveRequirement}). We have received your inquiry and look forward to discussing your project.`,

          // User auto-reply template variables
          user_reply_subject: `We Received Your ${capturedTrackTitle} Inquiry – BWise`,
          user_reply_html: buildInquiryAutoReplyHTML(inquiryData),
        },
        {
          honeypot,
          formOpenedAt: mountedAtRef.current,
        }
      );

      if (!isMountedRef.current || submissionSeqRef.current !== seq) return;

      if (result.ok) {
        setSubmissionState({
          status: 'success',
          submittedTrackTitle: capturedTrackTitle,
        });
      } else if (result.isRateLimited || result.failureKind === 'rate-limited') {
        setSubmissionState({
          status: 'rate-limited',
          retryAfterSeconds: result.retryAfterSeconds,
        });
      } else if (result.failureKind === 'not-configured') {
        setSubmissionState({ status: 'error', reason: 'not-configured' });
      } else if (result.failureKind === 'too-fast') {
        setSubmissionState({ status: 'error', reason: 'pre-dispatch' });
      } else {
        // Provider or network error where dispatch outcome cannot be confirmed.
        setSubmissionState({ status: 'delivery-unknown' });
      }
    } catch {
      if (!isMountedRef.current || submissionSeqRef.current !== seq) return;
      setSubmissionState({ status: 'delivery-unknown' });
    } finally {
      if (submissionSeqRef.current === seq) {
        inFlightRef.current = false;
      }
    }
  };

  const handleReset = () => {
    submissionSeqRef.current += 1;
    inFlightRef.current = false;
    setSubmissionState({ status: 'idle' });
    setErrors({});
    setHoneypot('');
    mountedAtRef.current = Date.now();
    hasEditedCategoryRef.current = false;
    hasEditedRequirementRef.current = false;
    setFormState({
      name: '',
      email: '',
      company: '',
      scope: CATEGORY_DEFAULT_REQUIREMENTS[selectedTrack],
      customRequirement: '',
      goals: '',
    });
  };

  return (
    <div className="min-h-screen bg-honeycomb-pattern relative overflow-x-clip text-stone-900 pt-28 sm:pt-32 lg:pt-36 pb-20">
      <HiveCornerDecorations />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
        {/* =====================================================================
            SECTION 01 — THE CONVERSATION OPENING
           ===================================================================== */}
        <section className="pb-10 sm:pb-14 border-b border-[#DED4C4]">
          <div className="max-w-5xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B45309]">
              LET&apos;S CONNECT
            </p>
            <h1
              className="mt-4 sm:mt-5 font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.05] text-[clamp(2.375rem,6.2vw,5.75rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block text-[#292524]">Great things begin</span>
              <motion.span
                className="block text-[#B45309]"
                variants={openingPhrase2Variants}
                initial={staticOpening ? false : 'hidden'}
                animate="visible"
              >
                with a conversation.
              </motion.span>
            </h1>
            <motion.p
              className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-[#57534E] max-w-2xl"
              variants={openingDescVariants}
              initial={staticOpening ? false : 'hidden'}
              animate="visible"
            >
              Tell us what you have in mind. Together, we can explore what&apos;s possible.
            </motion.p>
          </div>
        </section>

        {/* =====================================================================
            SECTION 02 — PROJECT INQUIRY (OPEN PROJECT BRIEF) & DIRECT CORRESPONDENCE
           ===================================================================== */}
        <section
          aria-label="Project inquiry and direct correspondence"
          className="pt-10 sm:pt-14 pb-14 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* PRIMARY POSITION: THE OPEN PROJECT BRIEF / PERSONAL ACKNOWLEDGEMENT */}
          <div className="lg:col-span-8">
            <OpenProjectBrief
              selectedTrack={selectedTrack}
              formState={formState}
              errors={errors}
              honeypot={honeypot}
              submissionState={submissionState}
              onTrackChange={handleTrackChange}
              onFieldChange={handleFieldChange}
              onHoneypotChange={setHoneypot}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>

          {/* SECONDARY POSITION: DIRECT CORRESPONDENCE (STEP 03) */}
          <ContactCorrespondence />
        </section>

        {/* =====================================================================
            SECTION 03 — THE CONVERSATION TABLE (STEP 03 & STEP 04)
           ===================================================================== */}
        <ConversationTable />

        {/* =====================================================================
            SECTION 04 — THE CONNECTION SIGNATURE (STEP 03)
           ===================================================================== */}
        <ContactClosingSection />
      </div>
    </div>
  );
};
