import React, { useState } from 'react';
import "./OurService.css";

const serviceList = [
  {
    title: "Market Research",
    description: "Know More",
    img: "/slide-search.png",
  },
  {
    title: "Website Design",
    description: "Know More",
    img: "/ion_images-outline.png",
  },
  {
    title: "SEO Services",
    description: "Know More",
    img: "/solar_graph.png",
  },
  {
    title: "Content Marketing",
    description: "Know More",
    img: "/radix-icons_rocket.png",
  },
];

const Services: React.FC = () => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleFlip = (index:number) => {
    setFlippedIndex(flippedIndex === index ? null : index)
  };

  return (
    <div className="text-white py-8 flex flex-col items-center">
    
      <div className="our-service text-center w-[1185px] h-[46px] mt-[-15px] ">
        <h2 className="text-3xl font-bold">
          Our <span className="text-blue-700">Services</span>
        </h2>
      </div>

      
      <div className="text-center w-[1100px] h-[88px] mt-3 ">
        <p className="text-2xl md:text-2xl font-semibold">
          Explore our comprehensive range of IT services designed to elevate your 
          <p className='text-2xl md:text-2xl font-semibold'>business to new heights.</p>
        </p>
      </div>

      
      <div className="text-center mt-[-8px] ">
        <p className="text-sm text-gray-400">
          We offer a wide range of IT solutions crafted to help your business succeed. Our services include innovative web design to</p>
          <p className='text-sm text-gray-400'> craft visually appealing and user-friendly websites, in-depth market research to provide you with key insights, powerful SEO</p>
         <p className='text-sm text-gray-400'> services to enhance your online visibility, and compelling content marketing to engage and retain your audience.
        </p>
      </div>

      
      <div className="text-center mt-2">
        <p className="text-sm text-gray-400">
          We are committed to delivering excellence and helping you achieve your business objectives with our</p> 
          <p className='text-sm text-gray-400'>expertise and dedication. Let us be your partner in success!
        </p>
      </div>

      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 mx-auto mt-9 gap-[20px]">
        {serviceList.map((service, index) => (
                    <div key={index} 
                        //  className="bg-neutral-900 w-[500px] h-[260px] border border-gray-900 rounded-lg p-8 text-center shadow-lg hover:shadow-blue-500 transition-all relative perspective-1000" 
                          className=' '
                          onClick={() => handleFlip(index)}>
          
                      <div className={`transform transition-transform duration-700 ${flippedIndex === index ? 'rotate-y-180' : ''}`}
                      style={{ transformStyle: 'preserve-3d' }}
                      >
          
                      <div className='bg-neutral-900 border w-full h-full border-gray-900 rounded-lg p-8 text-center shadow-lg hover:shadow-blue-500 transition-all relative' style={{ backfaceVisibility: 'visible' }}>
                      <div className="absolute top-[20px] left-[50%] translate-x-[-50%] w-[64.07px] h-[64.07px] rounded-[41.21px] border-[0.8px] border-gray-700 flex items-center justify-center bg-gray-800">
                        <img src={service.img} alt={service.title} className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-semibold mt-17">{service.title}</h3>
                      <p className="mt-4 text-blue-400 cursor-pointer hover:underline">
                        {service.description}
                      </p>
                    </div>
                    
                    {/* <div className='bg-neutral-900 text-lg w-[500px] h-[260px] border border-gray-900 rounded-lg p-8 text-center shadow-lg hover:shadow-blue-500 transition-all relative' style={{ backfaceVisibility: 'hidden' }}> */}
                   <div >
                    {/* <p className="text-lg">{service.description}</p> */}
                  </div>
                </div>
              </div>
            ))}
            </div>
            </div>
            );
          };


export default Services;