import { useEffect, useRef, useState } from "react";

const stats = [
  {
    number: 50,
    suffix: "+",
    label: "Projects\nDelivered",
  },
  {
    number: 20,
    suffix: "",
    label: "Team\nMembers",
  },
  {
    number: 8,
    suffix: "",
    label: "Tech Stacks\nMastered",
  },
  {
    number: 100,
    suffix: "%",
    label: "On-Time\nDelivery",
  },
];


function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const timer = setInterval(() => {
      start += 1;

      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }

    }, 20);

    return () => clearInterval(timer);

  }, [value]);


  return (
    <>
      {count}
      {suffix}
    </>
  );
}


export default function StatsBar() {

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);


  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        if(entry.isIntersecting){
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15
      }
    );


    if(sectionRef.current){
      observer.observe(sectionRef.current);
    }


    return () => observer.disconnect();

  }, []);



  return (
    <section
      ref={sectionRef}
      className="bg-white py-20"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4">

          {stats.map((item,index)=>(

            <div
              key={index}
              className={`
              flex flex-col items-center justify-center py-10
              border-gray-200

              ${index !== 3 ? "md:border-r" : ""}

              ${index < 2 ? "border-b md:border-b-0" : ""}
              `}
            >

              <h2 className="text-5xl font-bold text-[#162445]">

                {visible ? (
                  <Counter
                    value={item.number}
                    suffix={item.suffix}
                  />
                ) : (
                  "0"
                )}

              </h2>


              <p className="
                mt-4
                text-xs
                uppercase
                tracking-widest
                text-gray-500
                text-center
                whitespace-pre-line
              ">
                {item.label}
              </p>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}