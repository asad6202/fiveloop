import React from 'react'
import {FaReact, FaNodeJs, FaDocker, FaAws} from 'react-icons/fa'
import {
  SiNextdotjs,
  SiNestjs,
  SiTypescript,
  SiPostgresql,
  SiRedis,
  SiStripe,
  SiTailwindcss,
  SiSocketdotio,
} from "react-icons/si";

const technologies = [
    {
        name: "React",
        icon: <FaReact className="text-[#61DAFB]"/>
    },
     {
        name: "Next.js",
        icon: <SiNextdotjs className='text-[#000]'/>
    },
     {
        name: "Node.js",
        icon: <FaNodeJs className='text-[#417E38]'/>
    },
    {
        name: "Nest.js",
        icon: <SiNestjs className="text-[#E0234E]"/>
    },
     {
        name: "Typescript",
        icon: <SiTypescript className="text-[#3178C6]"/>
    },
     {
        name: "PostgreSQL",
        icon: <SiPostgresql className="text-[#4169E1]"/>
    },
     {
    name: "Redis",
    icon: <SiRedis className="text-[#DC382D]" />,
  },
  {
    name: "AWS",
    icon: <FaAws className="text-[#FF9900]" />,
  },
  {
    name: "Docker",
    icon: <FaDocker className="text-[#2496ED]" />,
  },
  {
    name: "Stripe",
    icon: <SiStripe className="text-[#635BFF]" />,
  },
  {
    name: "WebSockets",
    icon: <SiSocketdotio className='text-[#635BFF]'/>,
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="text-[#06B6D4]" />,
  },
]
const logoMarquee = () => {
  return (
    <>
    <section className='bg-[#F7F8FA] border-y border-gray-200 py-12 overflow-hidden'>
        <div className='container mx-auto px-6 lg:px-12'>
            <p className='text-center text-sm uppercase tracking-[0.3em] text-gray-500 mb-8'>,
               // Technologies we work Daily
            </p>
            <div className="relative group overflow-hidden">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-10 py-2 flex-shrink-0
                grayscale hover:grayscale-0 transition duration-200"
              >
                <span className="text-3xl">{tech.icon}</span>

                <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          {/* Fade Left */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#F7F8FA] to-transparent"></div>

          {/* Fade Right */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#F7F8FA] to-transparent"></div>
        </div>
        </div>
    </section>
    </>
  )
}

export default logoMarquee