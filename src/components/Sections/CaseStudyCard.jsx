import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../Ui';

/**
 * Standard case study card used on homepage strip and case studies index.
 */
const CaseStudyCard = ({ study }) => {
  if (!study) return null;

  return (
    <article className="border border-border rounded-xl overflow-hidden bg-white group hover:border-gold hover:shadow-lg transition duration-200">
      <Link
        to={`/case-studies/${study.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        aria-label={`View case study: ${study.title}`}
      >
        <div className="relative aspect-video overflow-hidden bg-bg-subtle">
          <img
            src={study.coverImage}
            alt={`${study.title} project cover`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <Badge
            variant="gold"
            className="absolute top-4 left-4 bg-gold text-navy"
          >
            {study.category}
          </Badge>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold font-display text-navy">
            {study.title}
          </h3>
          <p className="mt-2 text-sm italic text-text-muted">
            {study.tagline}
          </p>

          {study.automationBadges?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {study.automationBadges.map((badge) => (
                <Badge key={badge} variant="default">
                  {badge}
                </Badge>
              ))}
            </div>
          )}

          {study.automationImpact && (
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              {study.automationImpact}
            </p>
          )}

          <div className="flex flex-wrap gap-2 mt-5">
            {study.techStack?.slice(0, 4).map((item) => (
              <Badge key={item} variant="default">
                {item}
              </Badge>
            ))}
          </div>

          <span className="mt-5 text-gold text-sm font-medium inline-flex items-center gap-1">
            View Case Study
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default CaseStudyCard;
