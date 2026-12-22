import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import CtaBanner from '../../components/Sections/CtaBanner';
import CaseStudyCard from '../../components/Sections/CaseStudyCard';
import { Badge } from '../../components/Ui';
import {
  caseStudies,
  caseStudyCategories,
  getCaseStudiesByCategory,
  searchCaseStudies,
} from '../../data/case-studies';
import { Helmet } from 'react-helmet-async';

const CaseStudiesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredStudies = useMemo(() => {
    const byCategory = getCaseStudiesByCategory(activeCategory);
    return searchCaseStudies(query, byCategory);
  }, [activeCategory, query]);

  const featured = caseStudies.find((study) => study.featured);
  const showFeaturedBanner = Boolean(featured && activeCategory === 'All' && !query.trim());

  const gridStudies = useMemo(() => {
    if (!showFeaturedBanner || !featured) return filteredStudies;
    return filteredStudies.filter((study) => study.slug !== featured.slug);
  }, [filteredStudies, showFeaturedBanner, featured]);

  return (
    <>
     <Helmet>
  <title>Case Studies | Software Development Success Stories | Fiveloop</title>

  <meta
    name="description"
    content="Explore Fiveloop's case studies showcasing successful web applications, AI solutions, SaaS platforms, real-time systems, and custom software built for startups and enterprises."
  />
</Helmet>

      <section className="bg-navy py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            // Selected Work
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-white leading-tight max-w-3xl">
            A Few of Our Accomplishments
          </h1>
          <p className="mt-5 text-white/65 max-w-xl text-lg">
            A curated selection of products and systems we&apos;ve shipped —
            not everything we&apos;ve delivered. Built by the same engineers
            you&apos;d work with.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-border sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            {caseStudyCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-navy text-white'
                      : 'text-text-muted hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <label className="relative w-full lg:max-w-xs">
            <span className="sr-only">Search case studies</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or tech…"
              className="w-full rounded-lg border border-border bg-white pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          {showFeaturedBanner && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Badge variant="gold">Featured</Badge>
                <p className="text-sm text-text-muted">Highlighted engagement</p>
              </div>

              <article className="grid lg:grid-cols-2 bg-white border border-border rounded-xl overflow-hidden hover:border-gold transition-colors">
                <div className="min-h-[280px] lg:min-h-[420px] bg-bg-subtle">
                  <img
                    src={featured.coverImage}
                    alt={`${featured.title} project cover`}
                    className="w-full h-full object-contain lg:object-cover"
                  />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                  <Badge variant="gold" className="w-fit mb-5">
                    {featured.category}
                  </Badge>
                  <h2 className="text-3xl sm:text-4xl font-bold font-display text-navy">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-text-muted">{featured.tagline}</p>
                  <div className="mt-6 border-l-4 border-navy bg-bg-subtle p-4 text-navy font-semibold">
                    {featured.result}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {featured.techStack?.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                  <Link
                    to={`/case-studies/${featured.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-gold font-medium w-fit hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 rounded"
                  >
                    View Case Study →
                  </Link>
                </div>
              </article>
            </div>
          )}

          {gridStudies.length === 0 && !showFeaturedBanner ? (
            <div className="rounded-xl border border-dashed border-border bg-bg-subtle px-6 py-16 text-center">
              <h2 className="text-xl font-bold font-display text-navy">No projects found</h2>
              <p className="mt-2 text-text-muted max-w-md mx-auto">
                Try another category or clear your search to see all case studies.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
                className="mt-6 inline-flex rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                Reset filters
              </button>
            </div>
          ) : gridStudies.length > 0 ? (
            <>
              <div className="flex items-end justify-between gap-4 mb-8">
                <h2 className="text-2xl font-bold font-display text-navy">
                  {activeCategory === 'All' ? 'Selected Projects' : activeCategory}
                </h2>
                <p className="text-sm text-text-muted">
                  Showing {filteredStudies.length} highlight{filteredStudies.length === 1 ? '' : 's'}
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {gridStudies.map((study) => (
                  <CaseStudyCard key={study.slug} study={study} />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>

      <CtaBanner />
    </>
  );
};

export default CaseStudiesPage;
