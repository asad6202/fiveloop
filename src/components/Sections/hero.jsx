import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react';

 const fadeUp = (delay)=>({
        hidden:{
            opacity:0,
            y:20,
        },
        visible:{
            opacity:1,
            y:0,
        
        transition:{
            duration:0.6,
            delay,
            ease:[0.22,1,0.36,1]
        },
    }});

    const stats =[
        {
            number:"50+",
            title:"Projects",
            subtitle:"Delivered"
        },
        {
            number:"20",
            title:"Team ",
            subtitle:"Member"
        },
        {
            number:"20+",
            title:"Tech Stack",
            subtitle:"Covered"
        },
        {
            number:"100%",
            title:"On-Time",
            subtitle:"Delivery"
        },
    ]


const hero = () => {
  return (
    <>
    <section className='py-30 relative min-h-screen bg-navy overflow-hidden flex item-center'>
    {/* Background Diagonal Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="-20%"
          y1="20%"
          x2="120%"
          y2="80%"
          stroke="white"
          strokeWidth="2"
        />
        <line
          x1="-10%"
          y1="-10%"
          x2="110%"
          y2="50%"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
      <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full'>
            {/* {eyebrows} */}
            <motion.p className="uppercase tracking-[0.15em] text-gold text-xs"
            variants={fadeUp}
            initial="hidden"
            animate="visible">
             //  Boutique Agency · Lahore · Global Clients
            </motion.p>
            {/* {{heading}} */}
            <motion.h1
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="visible"
            className='mt-6 text-white font-bold text-3xl lg:text-7xl leading-tight'
            >
                We Build Products<br/> That Ship and Scale.
            </motion.h1>
              {/* Description */}
        <motion.p
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl text-lg text-white/65 leading-8"
        >
          FiveLoop is a boutique engineering agency based in Lahore.
          <br />
          A tight team of engineers and designers building
          <br />
          modern web products for clients worldwide.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fadeUp(0.32)}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-4 mt-10"
        >
          <a
            href="/case-studies"
            className="bg-gold hover:bg-gold-hover transition-all duration-300 text-[#162445] px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2"
          >
            See Our Work
            <ArrowRight size={18} />
          </a>

          <a
            href="/contact"
            className="border border-white text-white hover:bg-white hover:text-[#162445] transition-all duration-300 px-8 py-4 rounded-full font-semibold"
          >
            Let's Talk
          </a>
        </motion.div>
        {/* {stats} */}
         <motion.div
          variants={fadeUp(0.45)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/15"
        >
          {stats.map((item) => (
            <div key={item.number}>
              <h3 className="text-[#C8A96A] text-4xl font-bold">
                {item.number}
              </h3>

              <p className="mt-3 text-white/50 text-xs uppercase tracking-wider leading-5">
                {item.title}
                <br />
                {item.subtitle}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
    
    </>
  )
}

export default hero