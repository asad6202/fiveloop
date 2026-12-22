import { useEffect } from 'react';
import { services } from "../../data/services";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, ArrowRight, CheckCircle } from "lucide-react";
import CtaBanner from "../../components/Sections/CtaBanner";

const ServicesDetails = () => {
  const { slug } = useParams();

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-navy flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
        <p className="text-white/60 mb-8">The service page you are looking for does not exist.</p>
        <Link to="/services" className="bg-gold hover:bg-gold-hover text-navy font-semibold px-6 py-3 rounded-lg transition-colors">
          Back to Services
        </Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <>
      {/* Hero Banner Section */}
      <section className="bg-navy pt-32 pb-24 text-white relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link to="/services" className="hover:text-gold transition-colors">Services</Link>
            <ChevronRight size={14} className="text-gold/60" />
            <span className="text-white/80 font-medium truncate">{service.title}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              {/* Category tag */}
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold mb-4">
                // {service.category}
              </span>

              {/* Title */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {service.title}
              </h1>

              {/* Long Description */}
              <p className="mt-6 text-lg sm:text-xl text-white/70 leading-relaxed max-w-3xl">
                {service.longDescription}
              </p>

              {/* Call to Action Button */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-gold px-7 py-4 text-sm font-bold text-navy transition-all hover:bg-gold-hover hover:scale-[1.02] shadow-lg shadow-gold/10"
                >
                  Start This Project <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  View All Services
                </Link>
              </div>
            </div>

            {/* Icon Block */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold shadow-2xl backdrop-blur-sm">
                <Icon size={56} className="stroke-[1.5]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      {service.whatInclude && service.whatInclude.length > 0 && (
        <section className="bg-white py-24 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2 block">
                // Core Offerings
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                What's Included in {service.title}
              </h2>
              <p className="mt-4 text-slate-600">
                Every project is fully tailored, but here are the core pillars we always cover to ensure quality.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {service.whatInclude.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-gold/30 hover:bg-white hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle className="text-green-500 group-hover:text-gold transition-colors" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* The Process Section */}
      {service.process && service.process.length > 0 && (
        <section className="bg-[#F8FAFC] py-24 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2 block">
                // Process Roadmap
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                Our Delivery Process
              </h2>
              <p className="mt-4 text-slate-600">
                A transparent, step-by-step framework from initial scoping to live deployment.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {service.process.map((stepItem, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm relative group hover:shadow-md transition-all duration-200"
                >
                  {/* Step Number Tag */}
                  <div className="absolute -top-4 left-8 bg-[#162445] text-gold font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    Step 0{stepItem.step}
                  </div>
                  
                  <h3 className="font-bold text-navy text-xl mt-2 mb-3 group-hover:text-gold transition-colors">
                    {stepItem.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack Badge Section */}
      {service.techStack && service.techStack.length > 0 && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2 block">
                // Core Technologies
              </span>
              <h2 className="text-3xl font-bold text-navy">
                Our Project Tech Stack
              </h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {service.techStack.map((tech) => (
                <span 
                  key={tech} 
                  className="px-5 py-3 rounded-full text-sm font-semibold bg-slate-50 border border-slate-200 text-navy hover:border-[#D4AF37] hover:bg-gold-subtle hover:text-[#162445] transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
        )}
        {/* {service.relatedCaseStudies && service.relatedCaseStudies.length > 0 && (
             <section className="bg-bg-subtle py-24">
          <div className="container-page mx-auto px-6 max-w-7xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2 block"> // Related Work</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy">Related Case Studies</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {service.relatedCaseStudies.map((c) => (
                <Link
                  key={c.slug}
                  to="/case-studies/$slug"
                  params={{ slug: c.slug }}
                  className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-gold hover:shadow-sm"
                >
                  <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-xs font-semibold text-navy">
                    {c.category}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-navy">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                    View Case Study
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
            )} */}
        

      {/* CTA Footer Banner */}
      <CtaBanner />
    </>
  );
};

export default ServicesDetails;
