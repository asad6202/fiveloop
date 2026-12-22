import { Landmark,  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Truck,
  Building2,
  Plane, } from "lucide-react";


export const industries = [
    {
        id:1,
        title:"FinTech",
        icon:Landmark,
        description:"Payments, lending, and embedded finance solutions for regulated environments.",
        stats:[
            {
                value:"32%",
                label:"faster onboarding",
            },
            {
                value:"99.99%",
                label:"uptime",
            }
        ],
        painPoints:[
            "Compliance overhead slowing releases",
            "Fragmented data across rails",
            "Manual reconciliation",
        ],
        image:"/images/industries/fintech.jpg",
        
    },
     {
        id:2,
        title:"Healthcare",
        icon:HeartPulse,
        description:"HIPAA-ready healthcare software, patient portals and scheduling systems.",
        stats:[
            {
                value:"45%",
                label:"less paperwork",
            },
            {
                value:"24/7",
                label:"patient access",
            }
        ],
        painPoints:[
               "Patient scheduling",
      "Manual records",
      "System integration",
        ],
        image:"/images/industries/healthtech.png",
        
    },
    {
        id:3,
        title:"EdTech",
        icon:GraduationCap,
        description:"Learning platforms, LMS and educational tools for students and teachers.",
        stats:[
            {
                value:"28%",
                label:"lift in completion",
            },
            {
                value:"500%",
                label:"students supported",
            }
        ],
        painPoints:[
            "Outdated LMS UX",
            "No early-risk signals",
            "Disconnected tools",
        ],
        image:"/images/industries/edtech.jpg",
    },
    {
        id:4,
        title:"E-Commerce",
        icon:ShoppingCart,
        description:"Headless commerce, marketplace tools, and conversion-driven storefronts",
        stats:[
            {
                value:"3.2x",
                label:"GMV growth",
            },
            {
                value:"4300+",
                label:"active sellers",
            }
        ],
        painPoints:[
            "Slow storefronts",
            "Manual inventory",
            "Conversion drop-off",
        ],
     image:"/images/industries/ecommerce.jpg",  
    },
    {
        id:5,
        title:"Logistics",
        icon:Truck,
        description:"Fleet visibility, warehouse automation, and last-mile platforms.",
        stats:[
            {
                value:"75%",
                label:"error reduction",
            },
            {
                value:"1000+",
                label:"businesses launched",
            }
        ],
        painPoints:[
            "Blind last-mile",
         "Manual dispatch",
            "Reporting lag",
        ],
        image:"/images/industries/logistics.jpg",
    },
     {
        id:6,
        title:"Real Estate",
        icon:Building2,
        description:"Listing platforms, CRM systems, and tenant management tools.",
        stats:[
            {
                value:"30%",
                label:"Lead conversion",
            },
            {
                value:"100+",
                label:"agencies onboarded",
            }
        ],
        painPoints:[
            "Manual listing ops",
         "Tenant comms friction",
            "Slow lead routing",
        ],
        image:"/images/industries/real-estate.jpg",
    },
]