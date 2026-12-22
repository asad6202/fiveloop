import React from 'react'
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';


const ServicesGrid = () => {
    const sectionRef = useRef(null);
    const [visible,setVisible] = useState(false);

    useEffect(()=>{
        const observer = new IntersectionObserver(
            ([entry])=>{
                if(entry.isIntersecting){
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.05
            }
        );
        if(sectionRef.current){
            observer.observe(sectionRef.current);
        }
        return()=>observer.disconnect();
    },[]);


  return (
    <>
    <section
      ref={sectionRef}
      className="bg-[#F7F8FA] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-gray-500
            mb-4
          ">
            // What We Build
          </p>
          <h2 className="
            text-4xl
            font-bold
            text-[#162445]
            leading-tight
          ">
            End-to-End Engineering
            <br />
            Across the Full Stack
          </h2>
          <p className="
            mt-5
            text-gray-500
            max-w-xl
          ">
            Six specializations. A dedicated team for every project.
          </p>
        </div>
        {/* Cards Grid */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        ">
          {services.map((service,index)=>{
            const Icon = service.icon;
            return (
              <Link
                to={`/services/${service.slug}`}
                key={index}
                style={{
                  transitionDelay:`${index * 0.08}s`
                }}
                className={`group relative bg-white border border-gray-200 rounded-xl p-6 block
                  transition-all duration-200 hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(22,36,69,0.08)] overflow-hidden ${
                    visible
                    ?
                    "opacity-100 translate-y-0"
                    :
                    "opacity-0 translate-y-8"
                  }
                  duration-700
                `} >
                {/* Gold Left Border */}
                <div className="absolute left-0 top-0 h-full w-[3px] bg-[#D4AF37] scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-top"/>
                {/* Icon */}
                <div className="w-10 h-10 flex items-center justify-center rounded-lg
                  bg-[#162445]/10 text-[#162445] group-hover:bg-[#162445] group-hover:text-white transition-colors duration-200">
                  <Icon size={24}/>
                </div>
                {/* Title */}
                <h3 className="mt-4 text-xl font-bold text-[#162445]">
                  {service.title}
                </h3>
                {/* Description */}
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {service.description}
                </p>
                {/* Learn More */}
                <div className="mt-4 flex items-center gap-1 text-sm font-medium
                  text-[#D4AF37]">
                  Learn More
                  <ArrowRight size={16}className="transition-transform duration-200 group-hover:translate-x-1"/>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
    </>
  )
}

export default ServicesGrid