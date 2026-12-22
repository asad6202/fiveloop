import { ArrowRight } from "lucide-react"
import brokerHubImg from "../../assets/broker-hub.png"
import feltImg from "../../assets/felt.jpeg"
import lumnBioImg from "../../assets/lumn-bio.jpeg"
import {Link} from "react-router-dom"
const projects =[
    {
   category: "Marketplace",
    title: "Broker Hub",
    tagline:
      "Designed for Ticket brokers and Resellers",
    result:
      "Reduced operational time by 60% and improved team productivity.",
    image:
      brokerHubImg,
    tech: [
      "Next.js",
      "Nest.js",
      "PostgreSQL",
      "Stripe",
      "Saas Development"
    ],
    featured: true,
    },
      {
    category: "Real-Time App",
    title: "Felt Active",
    tagline:
      "Friday night home games to full-scale charity events.",
    image:
      feltImg,
    tech:[
      "Next.js",
      "WebSockets",
      "Redis",
      "PostgreSQL",
    ],
  },
     {
    category: "Health Care",
    title: "Lumn BIo",
    tagline:
      "Bringing clarity and insight to your health data",
    image:
      lumnBioImg,
    tech:[
      "Node.js",
      "OpenAi API",
      "Next.js",
      "PostgreSQL",
      "Fast API"
    ],
 
  },
]



const CaseStudies = () => {
  return (
    <>
    <section className='bg-[#F7F8FC] py-24'>
        <div className='mx-auto max-w-7xl px-6'>
            <div className='max-w-3xl mb-14'>
                <p className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-gray-500
            mb-4
          ">// Our Work</p>
          <h2 className='text-4xl
            font-bold
            text-[#162445]
            leading-tight'>
            Work That Speaks for Itself
          </h2>
          <p className='mt-5
            text-gray-500
            max-w-xl'>
                Real projects. Real clients. Real results.
            </p>
            </div>
            {/* Featured Project */}

                <div className=" mb-8">
                {projects
                .filter(project=>project.featured)
                .map((project,index)=>(
                <div key={index} className="grid lg:grid-cols-2 bg-white border border-gray-200 rounded-xl overflow-hidden">
                {/* Image */}
                <div className="h-[420px]">
                <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-contain"/>
                </div>
                {/* Content */}
                <div className=" p-10 flex flex-col justify-center">
                <span className="inline-flex w-fit px-3 py-1 text-xs uppercase tracking-wide bg-[#D4AF37]/10 text-[#B08B20] rounded-full mb-5">
                {project.category}
                </span>
                <h3 className="text-4xl font-bold text-[#162445]">{project.title}</h3>
                <p className="mt-4 text-gray-500">{project.tagline}</p>
                {/* Result */}
                <div className="mt-6 border-l-4 border-[#162445] bg-gray-50 p-4 text-[#162445] font-semibold">
                {project.result}
                </div>
                {/* Tech */}
                <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((item)=>(
                <span
                key={item}
                className="px-3 py-1 text-xs bg-gray-100 rounded-full text-gray-600">
                {item}
                </span>
                ))}
                </div>
                <button className="mt-8 flex items-center gap-2 text-[#D4AF37] font-medium group w-fit">
                View Case Study
                <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition"/>
                </button>
                </div>
                </div>
                ))}
                </div>
                {/* Two Normal Cards */}

                <div className="grid md:grid-cols-2 gap-8">
                {
                projects
                .filter(project=>!project.featured)
                .map((project,index)=>(
                <div key={index} className="border border-gray-200 rounded-xl overflow-hidden group hover:shadow-lg transition">
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover  group-hover:scale-105 transition duration-500"/>
                <span className="absolute top-4 left-4 px-3 py-1 text-xs bg-[#D4AF37] text-white rounded-full uppercase">
                    {project.category}</span>
                </div>
                {/* Content */}
                <div className="p-6">
                <h3 className="text-2xl font-bold text-[#162445]">
                {project.title}
                </h3>
                <p className="mt-2 text-sm italic text-gray-500">
                {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map(item=>(
                <span
                key={item}
                className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                {item}
                </span>
                ))}
                </div>

                <button
                className="mt-5 text-[#D4AF37] text-sm font-medium flex items-center gap-1">
                View Case Study
                <ArrowRight size={16}/>
                </button>
                </div>
                </div>
                ))
                }
                </div>
                {/* Button */}
                <div className="flex justify-center mt-14">
                <Link to="/case-studies"
                className="
                border
                border-[#162445]
                text-[#162445]
                px-8
                py-3
                rounded-full
                font-medium
                hover:bg-[#162445]
                hover:text-white
                transition">
                View All Work →
                </Link>
                </div>
        </div>
    </section>

    </>
  )
}

export default CaseStudies