import { useId, useMemo, useState } from 'react';
import {
  CheckCircle,
  ChevronDown,
  LoaderCircle,
  Mail,
  MapPin,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  budgetOptions,
  contactDetails,
  contactExpectations,
  contactFaqCategories,
  serviceOptions,
} from '../../data/contact';
import {
  isContactApiConfigured,
  submitContactForm,
} from '../../lib/submitContact';
import AskFiveLoopAI from '../../components/Sections/AskFiveLoopAI';
import { Helmet } from 'react-helmet-async';

const initialForm = {
  name: '',
  email: '',
  company: '',
  budget: '',
  services: [],
  details: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Full name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.budget) {
    errors.budget = 'Please select a budget range.';
  }

  if (!values.services.length) {
    errors.services = 'Select at least one service.';
  }

  if (!values.details.trim()) {
    errors.details = 'Tell us a bit about the project.';
  } else if (values.details.trim().length < 20) {
    errors.details = 'Please add a bit more detail (at least 20 characters).';
  }

  return errors;
}

const fieldClass =
  'w-full rounded-lg border border-border bg-white px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10 disabled:opacity-60';

const ContactUs = () => {
  const formId = useId();
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submitError, setSubmitError] = useState('');
  const [openFaq, setOpenFaq] = useState('');

  const apiConfigured = useMemo(() => isContactApiConfigured(), []);

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleService = (service) => {
    setValues((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((item) => item !== service)
          : [...prev.services, service],
      };
    });
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('loading');

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim() || undefined,
      budget: values.budget,
      services: values.services,
      details: values.details.trim(),
    };

    try {
      await submitContactForm(payload);
      setStatus('success');
      setValues(initialForm);
    } catch (error) {
      setStatus('error');
      setSubmitError(
        error?.message ||
          'Something went wrong. Email us at info@thefiveloop.com',
      );
    }
  };

  const mailtoHref = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
    'Project inquiry from FiveLoop website',
  )}`;

  return (
    <>
  <Helmet>
  <title>Contact Fiveloop</title>

  <meta
    name="description"
    content="Get in touch with Fiveloop to discuss your software, AI, or product development project."
  />
</Helmet>
      <section className="bg-navy py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            // Get In Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight max-w-3xl">
            Let&apos;s Build Your AI Product
          </h1>
          <p className="mt-4 text-white/65 max-w-2xl text-lg">
            Agents, RAG, chatbots, automation, or full-stack SaaS — tell us what
            you&apos;re building.
          </p>
        </div>
      </section>

      <section className="bg-bg-subtle py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <AskFiveLoopAI />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div>
            <p className="text-lg sm:text-xl text-text-muted leading-relaxed max-w-md">
              Prefer a human conversation? Send a brief — we&apos;ll get back within 24 hours.
            </p>

            <h2 className="mt-10 font-display text-xl font-bold text-navy">
              What to expect
            </h2>
            <ul className="mt-4 space-y-3">
              {contactExpectations.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text-primary">
                  <CheckCircle
                    className="text-gold shrink-0 mt-0.5"
                    size={20}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-4">
              <h2 className="font-display text-xl font-bold text-navy">
                Contact details
              </h2>

              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-center gap-3 text-text-muted hover:text-navy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 rounded"
              >
                <Mail size={18} className="text-gold shrink-0" aria-hidden="true" />
                {contactDetails.email}
              </a>

              <p className="flex items-center gap-3 text-text-muted">
                <MapPin size={18} className="text-gold shrink-0" aria-hidden="true" />
                {contactDetails.location}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={contactDetails.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-muted hover:text-navy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 rounded"
                >
                  <FaLinkedin size={18} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={contactDetails.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-muted hover:text-navy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 rounded"
                >
                  <FaGithub size={18} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>

            {!apiConfigured && (
              <p className="mt-8 rounded-lg border border-border bg-bg-subtle px-4 py-3 text-sm text-text-muted">
                Form delivery endpoint is not configured yet. You can still fill
                the form for validation, or email us directly at{' '}
                <a
                  href={mailtoHref}
                  className="text-navy font-medium underline underline-offset-2"
                >
                  {contactDetails.email}
                </a>
                .
              </p>
            )}
          </div>

          {/* Right column — form */}
          <div className="rounded-xl border border-border bg-bg-subtle p-6 sm:p-8">
            {status === 'success' ? (
              <div
                className="flex flex-col items-start gap-4 py-6"
                role="status"
                aria-live="polite"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <CheckCircle size={28} aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Message sent
                </h2>
                <p className="text-text-muted leading-relaxed">
                  Thanks! We&apos;ll be in touch within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-2 inline-flex rounded-lg border-2 border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Full Name <span className="text-gold">*</span>
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    disabled={status === 'loading'}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                    className={fieldClass}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id={`${formId}-name-error`} className="mt-1.5 text-sm text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-email`}
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Email <span className="text-gold">*</span>
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    disabled={status === 'loading'}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                    className={fieldClass}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p id={`${formId}-email-error`} className="mt-1.5 text-sm text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-company`}
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Company / Project
                  </label>
                  <input
                    id={`${formId}-company`}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    disabled={status === 'loading'}
                    className={fieldClass}
                    placeholder="Optional"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-budget`}
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Budget Range <span className="text-gold">*</span>
                  </label>
                  <select
                    id={`${formId}-budget`}
                    name="budget"
                    value={values.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    disabled={status === 'loading'}
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={errors.budget ? `${formId}-budget-error` : undefined}
                    className={fieldClass}
                  >
                    {budgetOptions.map((option) => (
                      <option key={option.label} value={option.value} disabled={!option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p id={`${formId}-budget-error`} className="mt-1.5 text-sm text-red-600">
                      {errors.budget}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="block text-sm font-medium text-navy mb-3">
                    Services Needed <span className="text-gold">*</span>
                  </legend>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {serviceOptions.map((service) => {
                      const checked = values.services.includes(service);
                      const checkboxId = `${formId}-service-${service}`;
                      return (
                        <label
                          key={service}
                          htmlFor={checkboxId}
                          className={`flex items-center gap-3 rounded-lg border bg-white px-3 py-3 text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'border-gold text-navy'
                              : 'border-border text-text-muted hover:border-navy/40'
                          }`}
                        >
                          <input
                            id={checkboxId}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service)}
                            disabled={status === 'loading'}
                            className="h-4 w-4 accent-navy"
                          />
                          {service}
                        </label>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="mt-1.5 text-sm text-red-600" role="alert">
                      {errors.services}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor={`${formId}-details`}
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Project Details <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id={`${formId}-details`}
                    name="details"
                    rows={4}
                    value={values.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    disabled={status === 'loading'}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? `${formId}-details-error` : undefined}
                    className={`${fieldClass} resize-y min-h-[120px]`}
                    placeholder="What are you building? Timeline? Must-haves?"
                  />
                  {errors.details && (
                    <p id={`${formId}-details-error`} className="mt-1.5 text-sm text-red-600">
                      {errors.details}
                    </p>
                  )}
                </div>

                {status === 'error' && submitError && (
                  <div
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    role="alert"
                  >
                    {submitError}{' '}
                    <a
                      href={mailtoHref}
                      className="font-semibold underline underline-offset-2"
                    >
                      Email {contactDetails.email}
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 text-base font-bold text-navy transition-colors hover:bg-gold-hover disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                >
                  {status === 'loading' ? (
                    <>
                      <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    'Send Message →'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-subtle py-16 sm:py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // FAQ
            </p>
            <h2 className="font-display text-3xl font-bold text-navy">
              AI, engineering &amp; engagement questions
            </h2>
            <p className="mt-3 text-text-muted">
              Detailed answers from our knowledge base. Expected response time: within 24 hours.
            </p>
          </div>

          <div className="space-y-10">
            {contactFaqCategories.map((group) => (
              <div key={group.category}>
                <h3 className="font-display text-xl font-bold text-navy mb-4">
                  {group.category}
                </h3>
                <div className="max-w-3xl space-y-3">
                  {group.items.map((faq) => {
                    const key = `${group.category}-${faq.question}`;
                    const isOpen = openFaq === key;
                    const panelId = `${formId}-faq-${key}`;
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-border bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaq(isOpen ? '' : key)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy"
                        >
                          <span className="font-semibold text-navy">{faq.question}</span>
                          <ChevronDown
                            size={18}
                            className={`shrink-0 text-text-muted transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div id={panelId} className="px-5 pb-4 text-sm text-text-muted leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
