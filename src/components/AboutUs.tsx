import React from "react";
import "./AboutUs.css";

const AboutUs: React.FC = () => {
    return(
        <>
        <div className="about-section text-white py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8">
            <div className="text-center">
                 <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold mt-0 sm:mt-2 md:mt-0">
                About <span className="text-blue-500">Us</span>
                </h2>
               </div>
            <div className="text-center max-w-7xl mx-auto mt-4 sm:mt-6 px-1">
                <p className="text-base sm:text-lg md:text-xl font-semibold leading-snug">
                    We specialize in offering <span className="text-blue-500">top-notch IT solutions</span>, including web design,
                    market research, SEO services, and content marketing.
                </p>
                <p className="text-sm sm:text-base mt-3 text-gray-400 leading-relaxed max-w-4xl mx-auto">
                    Our team of experts is dedicated to helping business grow by creating stunning websites, providing insightful market analysis,
                    optimizing your online presence, and crafting engaging content. We&apos;re here to support your success every step of the way!
                </p>
                <p className="text-sm sm:text-base mt-3 text-gray-400 leading-relaxed max-w-4xl mx-auto">
                    With a focus on innovation and client satisfaction, we tailor our services to meet your unique needs. Our goal is to provide you with the tools and strategies
                    necessary to thrive in today&apos;s competitive digital landscape. Partner with us and experience the difference that expertise and dedication can make.
                </p>
            </div>
            <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                <button type="button" className="feature-card w-full max-w-full min-h-[260px] sm:min-h-[300px] md:min-h-[340px] h-auto py-8 sm:pt-10 sm:pb-10 bg-fuchsia-950 border border-gray-600 rounded-lg p-5 sm:p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 box-border text-left touch-manipulation">
                    <div className="flex justify-center">
                        <img src="/Expertise.png" alt="" className="w-10 h-10"/>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-center mt-4">Expertise</h3>
                    <p className="text-center text-xs sm:text-sm mt-2 text-gray-400 leading-relaxed">
                        With a team of highly skilled and certified
                            professionals,we bring years of
                          experience in delivering outstanding IT 
                         services.We stay updated with the latest
                           industry trends and best practices to 
                           provide our clients with cutting-edge 
                         solutions tailored to their specific needs.
                    </p>
                </button>

                <button type="button" className="feature-card w-full max-w-full min-h-[260px] sm:min-h-[300px] md:min-h-[340px] h-auto py-8 sm:pt-10 sm:pb-10 bg-fuchsia-950 border border-gray-600 rounded-lg p-5 sm:p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 box-border text-left touch-manipulation">
                    <div className="flex justify-center">
                        <img src="/Technology.png" alt="" className="w-10 h-10"/>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-center mt-4">Technology</h3>
                    <p className="text-center text-xs sm:text-sm mt-2 text-gray-400 leading-relaxed">
                        We leverage the latest technology to
                       empower your business.Our state-of-the-
                        art tools and platform ensure seamless
                         integration,enhanced performance,and
                        robust security.We use the most reliable
                        and innovative technologies to keep your
                             business ahead of the curve.
                    </p>
                </button>

                <button type="button" className="feature-card w-full max-w-full min-h-[260px] sm:min-h-[300px] md:min-h-[340px] h-auto md:col-span-2 lg:col-span-1 py-8 sm:pt-10 sm:pb-10 bg-fuchsia-950 border border-gray-600 rounded-lg p-5 sm:p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 box-border text-left touch-manipulation">
                    <div className="flex justify-center">
                        <img src="/Results.png" alt="" className="w-10 h-10 mb-2"/>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-center mt-4">Results</h3>
                    <p className="text-center text-xs sm:text-sm mt-2 text-gray-400 leading-relaxed">
                        We have successfully helped numerous
                       businesses transform their ideas,enhance
                        their customer experiences,and achieve
                          their goals.We pride ourselves on
                        delivering tangible results that make a 
                             difference to your business.
                    </p>
                </button>

             </div>

            </div>
        </>
    );
};

export default AboutUs;
