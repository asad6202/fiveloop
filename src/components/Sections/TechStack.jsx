import { useState } from "react"
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiRedux,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiSocketdotio,
  SiStripe,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiTypeorm,

  SiDocker,
  SiGithubactions,
  SiVercel,
  SiNginx,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FaInfinity } from "react-icons/fa6";
import { AnimatePresence, motion } from "framer-motion";

const tabs =[
    "Frontend",
    "Backend",
    "Database",
    "DevOps",
]
const tech = {
    Frontend: [
     { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
    { name: "Redux", icon: SiRedux, color: "#764ABC" },
    ],
    Backend: [
         { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
    { name: "Express", icon: SiExpress, color: "#000000" },
    { name: "REST APIs", icon: TbApi, color: "#2563EB" },
    { name: "WebSockets", icon: SiSocketdotio, color: "#000000" },
    { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    ],
    Database:[
         { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Redis", icon: SiRedis, color: "#DC382D" },
    { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
    { name: "TypeORM", icon: SiTypeorm, color: "#FE0902" },
    ],
    DevOps:[
     
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
    { name: "Vercel", icon: SiVercel, color: "#000000" },
    { name: "CI/CD", icon: FaInfinity, color: "#16A34A" },
    { name: "Nginx", icon: SiNginx, color: "#009639" },
    ],
}

const TechStack = () => {
    const [active, setActive]= useState("Frontend");
  return (
    <>
    <section className='bg-subtle py-24'>
        <div className='mx-auto max-w-7xl px-6'>
        <div className='max-w-3xl mb-14'>
            <p className=' text-xs
            uppercase
            tracking-[0.3em]
            text-gray-500
            mb-4'>
                // Our Stack
            </p>
            <h2 className='text-4xl
            font-bold
            text-[#162445]
            leading-tight'>
                The Tools We Use in Production
            </h2>
            <p className=' mt-5
            text-gray-500
            max-w-xl'>Not buzzwords. Technologies we ship with daily</p>
        </div>
          <div className="mt-12 flex ">
          <div className="flex gap-2 rounded-xl border border-[--border] bg-white p-1 shadow-sm">

            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all

                  ${
                    active === tab
                      ? "bg-navy text-white"
                      : "text-muted hover:text-navy"
                  }
                `}
              >
                {tab}
              </button>
            ))}

          </div>
        </div>

        {/* Grid */}

        <div className="mt-12">

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-3 md:grid-cols-6 gap-6"
            >

              {tech[active].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.name}
                    whileHover={{ y: -5 }}
                    className="group flex flex-col items-center justify-center rounded-xl border border-[--border] bg-white p-6 transition-all hover:border-[--gold] hover:shadow-sm"
                  >

                    <Icon
                      size={36}
                      className="transition-all duration-300 grayscale group-hover:grayscale-0"
                      style={{
                        color: item.color,
                      }}
                    />

                    <span className="mt-3 text-xs text-[--text-muted]">
                      {item.name}
                    </span>

                  </motion.div>
                );
              })}

            </motion.div>

          </AnimatePresence>

        </div>
        </div>
    </section>
    </>
  )
}

export default TechStack