import { useState } from "react"
import { industries } from "../../data/industries"
import IndustryMenu from "./IndustriesMenu"
import IndustryContent from "./IndustryContent"


const IndustriesSection = () => {
    const [active, setActive] = useState(industries[0])
  return (
     <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-gold text-xs">
            // Industries
          </p>

          <h2 className="text-3xl font-bold text-navy mt-4">
            Software Built For Your Industry
          </h2>

          <p className="text-slate-500 mt-5 max-w-3xl mx-auto">
            We build scalable digital products tailored for
            regulated industries, marketplaces and modern businesses.
          </p>

        </div>

        <div className="grid lg:grid-cols-12 gap-8">

          <IndustryMenu
            industries={industries}
            active={active}
            setActive={setActive}
          />

          <IndustryContent
            industry={active}
          />

        </div>

      </div>

    </section>
  )
}

export default IndustriesSection