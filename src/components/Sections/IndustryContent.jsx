import {
  Check,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const IndustryContent = ( {industry}) => {
  return (
    <div className="lg:col-span-8">
        <div className="relative overflow-hidden bg-white rounded-3xl p-12 border min-h-[650px]">

        <div className="max-w-lg relative z-10">

          <h2 className="text-5xl font-bold text-navy">

            {industry.title}

          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-9">

            {industry.description}

          </p>

          {/* Stats */}

          <div className="grid grid-cols-2 gap-6 mt-7">

            {industry.stats.map((stat) => (

              <div
                key={stat.label}
                className="rounded-2xl bg-slate-50 p-8"
              >

                <h3 className="text-3xl font-bold text-navy">

                  {stat.value}

                </h3>

                <p className="text-slate-500 mt-2">

                  {stat.label}

                </p>

              </div>

            ))}

          </div>

          {/* Pain Points */}

          <div className="mt-10">

            <span className="bg-[#D4AF37]/10 text-navy px-4 py-2 rounded-lg uppercase tracking-wider text-xs font-bold">

              Pain Points We Solve

            </span>

            <div className="space-y-4 mt-8">

              {industry.painPoints.map((item) => (

                <div
                  key={item}
                  className="flex gap-3 items-start"
                >

                  <Check
                    className="text-gold mt-1"
                    size={18}
                  />

                  <p className="text-lg text-slate-600">

                    {item}

                  </p>

                </div>

              ))}

            </div>

          </div>

          <Link to="/contact" className="mt-10 inline-block text-navy font-semibold flex items-center gap-2 hover:gap-4 transition-all">

            Talk to a specialist

            <ArrowRight size={18} />

          </Link>

        </div>

        {/* Background Image */}
        <div className="hidden md:block absolute right-0 top-0 bottom-0 bg-black pointer-events-none z-0 overflow-hidden">
          <img
            src={industry.image}
            className="w-full h-full object-cover object-center opacity-60"
            alt={industry.title}
          />
          {/* Gradient overlay to blend with the card's white background */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent" />
        </div>

      </div>
    </div>
  )
}

export default IndustryContent