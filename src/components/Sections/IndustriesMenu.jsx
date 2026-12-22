import { ArrowRight } from "lucide-react";

const IndustriesMenu = ({
    industries,active,setActive
}) => {
  return (
    <div className="lg:col-span-4">
        <div className="bg-white rounded-3xl border p-4">
            {industries.map((industry) => {
                const Icon = industry.icon;
                const selected = active.id === industry.id;
                return(
                    <button key={industry.id}
                    onClick={()=> setActive(industry)}
                    className={` cursor-pointer w-full flex justify-between items-center px-6 py-5 rounded-2xl transition-all mb-2

              ${
                selected
                  ? "bg-navy text-white"
                  : "hover:bg-slate-50 text-navy"
              }`}
                    >
                        <div className="flex items-center gap-4">

                <Icon size={20} />

                <span className="font-semibold">
                  {industry.title}
                </span>

              </div>

              <ArrowRight size={18} />


                    </button>
                )
            })}
        </div>
    </div>
  )
}

export default IndustriesMenu