import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  ChevronRight,
} from 'lucide-react';
import CtaBanner from '../../components/Sections/CtaBanner';
import { Badge, Button } from '../../components/Ui';
import {
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from '../../data/case-studies';

const CaseStudyDetails = () => {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const study = getCaseStudyBySlug(slug);
  const { prev, next } = getAdjacentCaseStudies(slug);

  if (!study) {
    return (
      <div className="min-h-[70vh] bg-navy flex flex-col items-center justify-center text-white p-6 text-center">
        <h1 className="text-4xl font-bold font-display mb-4">Case Study Not Found</h1>
        <p className="text-white/60 mb-8 max-w-md">
          The project page you are looking for does not exist or may have been moved.
        </p>
        <Button to="/case-studies" variant="primary">
          Back to Case Studies
        </Button>
      </div>
    );
  }

  return (
    <>
      <section className="bg-navy pt-28 pb-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link to="/case-studies" className="hover:text-gold transition-colors">
              Case Studies
            </Link>
            <ChevronRight size={14} className="text-gold/60" aria-hidden="true" />
            <span className="text-white/80 font-medium truncate">{study.title}</span>
          </nav>

          <Badge variant="gold" className="mb-5">
            {study.category}
          </Badge>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl">
            {study.title}
          </h1>
          <p className="mt-4 text-xl text-white/60 max-w-3xl">{study.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              {study.type}
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              {study.duration}
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              {study.techStack?.length || 0} Technologies
            </span>
          </div>

          {study.automationBadges?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {study.automationBadges.map((badge) => (
                <Badge key={badge} variant="gold">
                  {badge}
                </Badge>
              ))}
            </div>
          )}

          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy hover:bg-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Visit Live Site →
            </a>
          )}

          <div className="mt-10 rounded-xl overflow-hidden border border-white/10 bg-white/5">
            <img
              src={study.coverImage}
              alt={`${study.title} cover`}
              className="w-full min-h-[350px] object-cover object-top"
            />
          </div>
        </div>
      </section>

      {study.overview && (
        <section className="bg-white py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// Overview</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-4">Project Snapshot</h2>
            <p className="text-text-muted text-lg leading-relaxed max-w-3xl">
              {study.overview}
            </p>
          </div>
        </section>
      )}

      {study.automationImpact && (
        <section className="bg-bg-subtle py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // AI &amp; Automation Impact
            </p>
            <h2 className="font-display text-3xl font-bold text-navy mb-4">
              How automation improved the work
            </h2>
            <p className="text-text-muted text-lg leading-relaxed max-w-3xl">
              {study.automationImpact}
            </p>
          </div>
        </section>
      )}

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// The Problem</p>
          <h2 className="font-display text-3xl font-bold text-navy mb-6">The Challenge</h2>
          <div className="border-l-[3px] border-gold pl-6 max-w-3xl">
            <p className="text-text-primary text-lg leading-relaxed">{study.problem}</p>
          </div>
        </div>
      </section>

      <section className="bg-bg-subtle py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// The Solution</p>
          <h2 className="font-display text-3xl font-bold text-navy mb-6">What We Built</h2>
          <p className="text-text-muted text-lg leading-relaxed max-w-3xl mb-10">
            {study.solution}
          </p>

          {study.keyFeatures?.length > 0 && (
            <ul className="grid gap-4 md:grid-cols-2">
              {study.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 rounded-xl border border-border bg-white p-5"
                >
                  <CheckCircle className="text-gold shrink-0 mt-0.5" size={20} aria-hidden="true" />
                  <span className="text-navy text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {study.process?.length > 0 && (
        <section className="bg-white py-20 border-y border-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// Process</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-10">How We Delivered</h2>

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {study.process.map((step) => (
                <li
                  key={step.step}
                  className="rounded-xl border border-border bg-bg-subtle p-6 relative"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy text-sm font-bold mb-4">
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {study.challenges?.length > 0 && (
        <section className="bg-bg-subtle py-20">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// Challenges</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-8">
              What Made It Hard
            </h2>
            <ul className="space-y-4 max-w-3xl">
              {study.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="rounded-xl border border-border bg-white px-5 py-4 text-navy"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// The Outcome</p>
          <h2 className="font-display text-3xl font-bold text-navy mb-8">The Result</h2>

          <div className="rounded-xl bg-navy p-8 sm:p-10">
            <p className="text-white text-lg leading-relaxed max-w-3xl">
              {study.result}
            </p>

            {study.metrics?.length > 0 && (
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {study.metrics.map((metric) => (
                  <div key={`${metric.value}-${metric.label}`}>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-gold">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm text-white/60">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {study.techStack?.length > 0 && (
        <section className="bg-bg-subtle py-20">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// Stack Used</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-8">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {study.techStack.map((tech) => (
                <Badge key={tech} className="px-4 py-2 text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>
      )}

      {study.gallery?.length > 0 && (
        <section className="bg-white py-20 border-y border-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">// Gallery</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-8">
              Project Visuals
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {study.gallery.map((image, index) => (
                <div
                  key={`${study.slug}-gallery-${index}`}
                  className="rounded-xl overflow-hidden border border-border bg-bg-subtle"
                >
                  <img
                    src={image}
                    alt={`${study.title} gallery image ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover min-h-[240px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {study.testimonial && (
        <section className="bg-navy py-20">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // Client Words
            </p>
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              Client Feedback
            </h2>
            <blockquote className="max-w-3xl rounded-xl border border-white/12 bg-white/8 p-6 sm:p-8 backdrop-blur-sm">
              <p className="text-white/85 text-base sm:text-lg leading-relaxed italic">
                &ldquo;{study.testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy text-sm font-bold"
                  aria-hidden="true"
                >
                  {study.testimonial.initials}
                </span>
                <div>
                  <cite className="not-italic font-semibold text-white text-sm">
                    {study.testimonial.name}
                  </cite>
                  <p className="text-white/55 text-xs">
                    {study.testimonial.role}, {study.testimonial.company}
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      <section className="bg-white py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-2">
          {prev ? (
            <Link
              to={`/case-studies/${prev.slug}`}
              className="group rounded-xl border border-border p-6 hover:border-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              <span className="inline-flex items-center gap-2 text-sm text-text-muted mb-3">
                <ArrowLeft size={16} aria-hidden="true" />
                Previous Project
              </span>
              <p className="font-display text-xl font-bold text-navy group-hover:text-gold transition-colors">
                {prev.title}
              </p>
              <p className="mt-1 text-sm text-text-muted">{prev.category}</p>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to={`/case-studies/${next.slug}`}
              className="group rounded-xl border border-border p-6 text-right hover:border-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              <span className="inline-flex items-center gap-2 text-sm text-text-muted mb-3 ml-auto">
                Next Project
                <ArrowRight size={16} aria-hidden="true" />
              </span>
              <p className="font-display text-xl font-bold text-navy group-hover:text-gold transition-colors">
                {next.title}
              </p>
              <p className="mt-1 text-sm text-text-muted">{next.category}</p>
            </Link>
          ) : null}
        </div>
      </section>

      <CtaBanner />
    </>
  );
};

export default CaseStudyDetails;
