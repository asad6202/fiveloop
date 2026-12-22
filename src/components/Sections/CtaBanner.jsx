import React from 'react'
import { Link } from 'react-router-dom'
const CtaBanner = () => {
  return (
    <>
    <section className='bg-[#F7F8FA] py-24'>
        <div className='mx-auto max-w-7xl px-6'>
            <div className=' text-center'>
                <p className='text-xs
            uppercase
            tracking-[0.3em]
            text-gray-500
            mb-4'>
            // Let's Build Together
                </p>
                <h2 className='text-4xl
            font-bold
            text-[#162445]
            leading-tight mt-5'>
                Have A Project In Mind?
                </h2>
                <p className='mt-4 text-gray-600 text-lg '>
                    Free 30-minute discovery call. We scope it, price it, and<br/>
                    tell you exactly how long it'll take. No fluff.
                </p>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 text-base font-bold text-white transition-colors hover:bg-navy-light">
                    Start a Conversation →
                </Link>
            </div>
        </div>

    </section>
    </>
  )
}

export default CtaBanner