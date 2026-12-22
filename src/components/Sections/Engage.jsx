import { Briefcase, Lightbulb, Users,Rocket } from 'lucide-react'


const engagement = [
    {
        icon: Briefcase,
        title: 'Fixed Scope Project',
        description: "Perfect for businesses with clearly defined requirements.",
        color: "bg-blue-50 text-blue-600",
        bullets: [
            "Fixed milestones",
            "Clear timeline",
            "Dedicated project manager",
            "QA & Testing",
            "Production deployment",
        ]
    },
       {
        icon: Users,
        title: 'Dedicated Development Team',
        description: "Extend your in-house team with experienced developers.",
        color: "bg-blue-50 text-blue-600",
        bullets: [
            "Full-stack developers",
            "UI/UX designers",
            "QA engineers",
            "Daily collaboration",
            "Flexible scaling",
        ]
    },
  
       {
        icon: Lightbulb,
        title: 'Product Discovery & Consulting',
        description: "Turn your idea into a clear execution plan.",
        color: "bg-blue-50 text-blue-600",
        bullets: [
            "Product workshops",
            "Technical architecture",
            "Feature roadmap",
            "Cost estimation",
            "Delivery plan",
        ]
    },
      {
        icon: Rocket,
        title: 'MVP Launch',
        description: "Launch your startup in weeks—not months.",
        color: "bg-blue-50 text-blue-600",
        bullets: [
            "UX/UI Design",
            "Full-stack development",
            "Authentication",
            "Payments",
            "Cloud deployment",
        ]
    },
    
]
const Engage = () => {
    return (
        <>
        <section className='bg-[#F7F8FA]'>
            <div className='py-24 max-w-7xl mx-auto'>
                <div>
                    <p className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-gray-500
            mb-4
          ">// How We Engage</p>
                    <h2 className='text-4xl
            font-bold
            text-[#162445]
            leading-tight'>Build your product your way.</h2>
                    <p className='mt-5
            text-gray-500
            max-w-xl'>Choose the engagement model that matches your timeline, budget, and business goals. Every engagement is backed by senior engineers, transparent communication, and predictable delivery.</p>
                </div>
                <div className='grid gap-8 md:grid-cols-2 xl:grid-cols-4 mt-6'>
                    {engagement.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title}
                                className="group rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C9A227] hover:shadow-2xl">
                                <div className="">
                                    <Icon size={28} />
                                </div>
                                <h3 className='mt-3 text-2xl font-bold text-[#162445]'>
                                    {item.title}
                                </h3>
                                <p className="mt-4 text-gray-600 leading-7">
                                    {item.description}
                                </p>

                                {/* Features */}

                                <ul className="mt-8 space-y-4">
                                    {item.bullets.map((bullet) => (
                                        <li
                                            key={bullet}
                                            className="flex items-center text-gray-700"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></span>
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        )
                    })}
                </div>

            </div>
</section>

        </>
    )
}

export default Engage