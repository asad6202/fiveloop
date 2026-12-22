import React from 'react'

const testimonials=[
    {
      quote:
      "Fiveloop stayed committed to a project that probably went beyond what was initially expected and ultimately got it to a very good place. I feel like he and his team are highly skilled and ultimately the result is quite impressive, with more functionality than initially anticipated. I would definitely hire him again",
      name: "Mitchell",
      role: "Product Director",
      company: "Lumn Bio",
      initials: "LM",
    },
      {
      quote:
      "Muhammad is a highly talented developer and truly fantastic to work with. His constant communication makes development seamless and I highly recommend his work, especially at early stage projects that need technical directionality.",
      name: "Yuv",
      role: "CTO",
      company: "Navega Technologies",
      initials: "NT",
    },
      {
      quote:
      "Amazing work by Muhammad. I really enjoyed working with him. He was fast, efficient, and was able to solve problems and predict needs and outcomes. Great job all around!",
      name: "Lawarence",
      role: "Founder",
      company: "Felt",
      initials: "FE",
    },
]

const Testimonials = () => {
  return (
    <>
<section className='bg-navy py-24'>
    <div className='mx-auto max-w-7xl px-6'>
        <div className='max-w-3xl mb-14'>
            <p className=' text-xs
            uppercase
            tracking-[0.3em]
            text-gold
            mb-4'>// Client Words</p>
            <h2 className='  text-4xl
            font-bold
            text-white'>
                What Clients Say
            </h2>
        </div>
                {/* Cards */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-6
          "
        >


          {testimonials.map((item,index)=>(


            <div
              key={index}
              className="
                bg-white/10
                border
                border-white/10
                rounded-xl
                p-6
                backdrop-blur-sm
              "
            >


              {/* Stars */}

              <div
                className="
                  text-[#D4AF37]
                  text-sm
                  tracking-wider
                "
              >
                ★★★★★
              </div>



              {/* Quote */}

              <p
                className="
                  mt-3
                  text-white/85
                  text-base
                  leading-relaxed
                  italic
                "
              >
                "{item.quote}"
              </p>




              {/* Divider */}

              <div
                className="
                  h-px
                  bg-white/15
                  mt-5
                "
              />




              {/* User */}

              <div
                className="
                  flex
                  items-center
                  mt-5
                "
              >


                {/* Avatar */}

                <div
                  className="
                    w-10
                    h-10
                    rounded-full
                    bg-[#D4AF37]
                    text-[#162445]
                    flex
                    items-center
                    justify-center
                    font-bold
                    text-sm
                  "
                >
                  {item.initials}
                </div>



                <div className="ml-3">


                  <h4
                    className="
                      text-white
                      font-semibold
                      text-sm
                    "
                  >
                    {item.name}
                  </h4>



                  <p
                    className="
                      text-white/55
                      text-xs
                    "
                  >
                    {item.role}, {item.company}
                  </p>


                </div>


              </div>



            </div>


          ))}


        </div>

    </div>
</section>
    </>
  )
}

export default Testimonials