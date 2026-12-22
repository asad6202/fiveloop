import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBanner from '../../components/Sections/CtaBanner';
import { services } from '../../data/services';
import Engage from '../../components/Sections/Engage';
import TechStack from '../../components/Sections/TechStack';
import { Helmet } from 'react-helmet-async';

const Services = () => {

  return (
    <>
      <Helmet>
        <title>Software Development Services | Fiveloop</title>

        <meta
          name="description"
          content="Explore Fiveloop's software development services including AI development, SaaS, MVPs, real-time applications, and cloud solutions."
        />
      </Helmet>
      <section className="bg-navy py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="max-w-3xl mb-14">
            <p className="
              text-xs
              uppercase
              tracking-[0.3em]
              text-gold
              mb-4
            ">
              // Services
            </p>
            <h2 className="
              text-6xl
              font-bold
              text-white
              leading-tight
            ">
              What We Specialize In
            </h2>
            <p className="
              mt-5
              text-white/65
              max-w-xl
              text-lg
            ">
              We do everything
              with a dedicated team assigned to every engagement.

            </p>
          </div>
        </div>
      </section>
      <section className='bg-white py-20'>
        <div className='mx-auto max-w-7xl'>
          {/* Cards Grid */}
          <div className="
          grid
          lg:grid-cols-2
          gap-8
        ">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={service.slug}
                  to={`/services/${service.slug}`}
                  className='block group'>
                  <div

                    className="group bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] hover:shadow-2xl transition-all duration-300 p-8"
                  >

                    <div className="grid md:grid-cols-2 gap-8">

                      {/* Left */}
                      <div>

                        <div className="w-14 h-14 rounded-xl bg-[#162445]/10 flex items-center justify-center mb-6 group-hover:bg-[#162445] transition">

                          <Icon
                            className="text-[#162445] group-hover:text-white"
                            size={28}
                          />

                        </div>

                        <h3 className="text-2xl font-bold text-[#162445] mb-4">
                          {service.title}
                        </h3>

                        <p className="text-slate-600 leading-7">
                          {service.description}
                        </p>

                      </div>

                      {/* Right */}
                      <div>

                        <h4 className="font-semibold text-[#162445] mb-5">
                          Deliverables
                        </h4>

                        <ul className="space-y-4">

                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-slate-600"
                            >
                              <CheckCircle
                                size={18}
                                className="text-green-500 mt-1"
                              />

                              <span>{item}</span>
                            </li>
                          ))}

                        </ul>

                        <div
                          className="inline-flex items-center gap-2 mt-8 font-semibold text-[#D4AF37] hover:gap-3 transition-all"
                        >
                          Start This Project
                          <ArrowRight size={18} />
                        </div>

                      </div>

                    </div>

                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </section>
      <Engage />
      <TechStack />
      <CtaBanner />
    </>
  );
};

export default Services;



