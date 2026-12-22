import { Users, FileText, Target, Eye, Compass } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import TechStack from '../../components/Sections/TechStack';
import CtaBanner from '../../components/Sections/CtaBanner';
import { CountUp } from '../../components/Ui';
import {
  companyStats,
  coreValues,
  howWeWork,
  showTeamGrid,
  team,
} from '../../data/team';
import { Helmet } from 'react-helmet-async';

const howWeWorkIcons = {
  users: Users,
  github: FaGithub,
  'file-text': FileText,
};

const AboutUs = () => {
  return (
    <>

    <Helmet>
      <title>About Fiveloop | AI & Full Stack Software Development Company</title>
      <meta
  name="description"
  content="Learn about Fiveloop, a software development company specializing in AI solutions, SaaS products, web applications, and scalable digital experiences. Meet the team behind innovative software."
/>
    </Helmet>
      {/* Hero */}
      <section className="bg-navy py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            // About FiveLoop
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl">
            Product Engineering.
            <br />
            Clear Delivery.
            <br />
            Built to Last.
          </h1>
          <p className="mt-6 text-white/60 text-lg max-w-2xl leading-relaxed">
            We&apos;re a software engineering company in Lahore building SaaS
            platforms, full-stack products, healthcare-ready systems, and
            practical AI features for clients worldwide.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // Who We Are
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-6">
              SaaS and product engineering with production discipline
            </h2>
            <div className="space-y-5 text-text-muted text-base sm:text-lg leading-relaxed">
              <p>
                FiveLoop is a growing team of up to 20 engineers, designers, and
                problem-solvers based in Lahore. We partner with startups, SMEs, and
                enterprises who need SaaS platforms, healthcare systems, and modern
                software shipped with clear scope and reliable delivery.
              </p>
              <p>
                Our specialization sits in the MERN / Next.js / NestJS / PostgreSQL
                stack, plus selective AI features. Across 50+ projects,
                we&apos;ve shipped full-stack apps, SaaS MVPs, health platforms,
                real-time systems, and legacy modernization without the overhead of
                a large outsourcing firm.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {companyStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-bg-subtle p-6 text-center"
              >
                <p className="font-display text-4xl sm:text-5xl font-bold text-navy">
                  <CountUp target={stat.value} suffix={stat.suffix} duration={1.2} />
                </p>
                <p className="mt-3 text-xs uppercase tracking-wide text-text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-bg-subtle py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <article className="rounded-xl border border-border bg-white p-8 border-l-[3px] border-l-gold">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/15 text-gold mb-5">
                <Target size={22} aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy mb-3">
                Mission
              </h2>
              <p className="text-text-muted leading-relaxed">
                Help ambitious teams ship reliable digital products — with
                dedicated engineers, transparent process, and architecture that
                survives the next version of the product.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-white p-8 border-l-[3px] border-l-gold">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/15 text-gold mb-5">
                <Eye size={22} aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy mb-3">
                Vision
              </h2>
              <p className="text-text-muted leading-relaxed">
                Be the boutique partner founders trust when they need enterprise
                delivery quality without enterprise bureaucracy — from Lahore to
                clients worldwide.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // Core Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
              What guides every engagement
            </h2>
            <p className="mt-4 text-text-muted max-w-xl">
              Principles we hold on every project — not slideware, operating norms.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {coreValues.map((value) => (
              <article
                key={value.title}
                className="rounded-xl border border-border bg-bg-subtle p-6 hover:border-gold transition-colors"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/8 text-navy mb-4">
                  <Compass size={18} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team — only when confirmed headcount supports a grid */}
      {showTeamGrid && (
        <section className="bg-white py-20 sm:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
                // The Team
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                People Behind the Product
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => (
                <article
                  key={member.name}
                  className="rounded-xl border border-border bg-bg-subtle p-6 text-center"
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="mx-auto h-20 w-20 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy text-gold font-bold text-xl"
                      aria-hidden="true"
                    >
                      {member.initials}
                    </div>
                  )}
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{member.role}</p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center text-navy hover:text-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 rounded"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <FaLinkedin size={18} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How We Work */}
      <section className="bg-bg-subtle py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              // How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
              Development process you can trust
            </h2>
            <p className="mt-4 text-text-muted max-w-xl">
              A simple operating model: dedicated people, visible code, and fixed
              scope.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {howWeWork.map((item) => {
              const Icon = howWeWorkIcons[item.icon] || Users;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-border bg-white p-6 border-l-[3px] border-l-gold"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/15 text-gold mb-5">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stack + CTA — reuse homepage sections */}
      <TechStack />
      <CtaBanner />
    </>
  );
};

export default AboutUs;
