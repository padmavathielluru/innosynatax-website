import React from 'react';
import "./Testimonials.css"

const Testimonials: React.FC = () => {
    return (
        <div className="testimonials text-white py-16 px-6">
            <div className="max-w-7xl mx-auto text-center mt-[-4]">
            <h2 className="text-3xl font-bold">
               <p>We believe that <span className="text-blue-500">technology</span>has the power to</p>
               <p className="mt-2"> <span className="text-blue-500">transform</span> our world</p>
            </h2>
            <p className="mt-3 text-sm text-gray-400">
            That's why we're committed to offering cutting-edge IT solutions for businesses of all sizes. Our experienced team </p>
            <p className='text-gray-400 text-sm'>is here to help you achieve your objectives and excel in the rapidly changing digital space!
            </p>
            </div>

            <div className="stats flex flex-col md:flex-row justify-center items-center text-center gap-10 mt-10">
                <div>
                    <h3 className='text-4xl font-bold'>100+</h3>
                    <p className="text-gray-400 text-sm mt-12">Successful Projects</p>
                </div>
                <div>
                    {/* <h3 className="w-40 h-[2px] bg-blue-500 hidden md:block"></h3> */}
                    <img src="/Arrowkey.png" alt="Arrowkey" className="arrow w-40 h-[2px]"/>
                </div>
                <div>
                    <h3 className="text-4xl font-bold">98%</h3>
                    <p className="text-gray-400 text-sm mt-12">Satisfied Clients</p>
                </div>
                {/* <div className="w-40 h-[2px] bg-blue-500 hidden md:block"></div> */}
                <img src="/Arrowkey.png" alt="Arrowkey" className="arrow w-40"/>
                <div>
                    <h3 className="text-4xl font-bold">10+</h3>
                    <p className="text-gray-400 text-sm mt-12">Years of Experience</p>
                </div>
            </div>


            <div className="background bg-gray-400  w-[1660px] h-[137px] opacity-50 gap-[40px] px-[104px] py-[10px] mt-20 rounded-lg">
                <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-10">

                </div>
            </div>
        </div>
    );
}

export default Testimonials;