import React from 'react';
import "./Testimonials.css"

const Testimonials: React.FC = () => {
    return (
        <div className="testimonials text-white py-10 sm:py-14 md:py-16 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto text-center mt-0 sm:mt-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight px-1">
               <span className="block">We believe that <span className="text-blue-500">technology</span> has the power to</span>
               <span className="block mt-2"><span className="text-blue-500">transform</span> our world</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-3xl mx-auto">
            That&apos;s why we&apos;re committed to offering cutting-edge IT solutions for businesses of all sizes. Our experienced team
            is here to help you achieve your objectives and excel in the rapidly changing digital space!
            </p>
            </div>

            <div className="stats flex flex-col sm:flex-row flex-wrap justify-center items-center text-center gap-6 sm:gap-8 md:gap-10 mt-8 sm:mt-10 px-2">
                <div className="min-w-[120px]">
                    <h3 className='text-3xl sm:text-4xl font-bold'>100+</h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-3 md:mt-4">Successful Projects</p>
                </div>
                <div className="hidden sm:flex items-center justify-center shrink-0" aria-hidden>
                    <img src="/Arrowkey.png" alt="" className="arrow w-24 md:w-40 h-[2px] object-cover max-w-full"/>
                </div>
                <div className="min-w-[120px]">
                    <h3 className="text-3xl sm:text-4xl font-bold">98%</h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-3 md:mt-4">Satisfied Clients</p>
                </div>
                <div className="hidden sm:flex items-center justify-center shrink-0" aria-hidden>
                    <img src="/Arrowkey.png" alt="" className="arrow w-24 md:w-40 h-[2px] object-cover max-w-full"/>
                </div>
                <div className="min-w-[120px]">
                    <h3 className="text-3xl sm:text-4xl font-bold">10+</h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-3 md:mt-4">Years of Experience</p>
                </div>
            </div>
        </div>
    );
}

export default Testimonials;
