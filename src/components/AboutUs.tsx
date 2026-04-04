import React from "react";
import "./AboutUs.css";

const AboutUs: React.FC = () => {
    return(
        <>
        <div className="about-section text-white py-16 px-6">
            <div className="text-center">
                 <h2 className="text-3xl text-center font-bold mt-[-40px]">
                About <span className="text-blue-500">Us</span>
                </h2>
               </div>
            <div className="text-center max-w-7xl mx-auto mt-3">
                <p className="text-xl font-semibold">
                    We specialize in offering <span className="text-blue-500">top-notch IT solutions</span>, including web design,</p>
                    <p className="text-xl font-semibold">
                    market research,SEO services, and content marketing.
                </p>
                <p className="text-sm mt-2 text-gray-400">
                    Our team of experts is dedicated to helping business grow by creating stunning websites,providing insightful market analysis,</p>
                    <p className="text-sm text-gray-400">
                        optimizing your online presence,and crafting engaging content,We're here to support your success every step of the way!
                    </p>
                <p className="text-sm mt-2 text-gray-400">
                    With a focus on innovation and client satisfaction,we tailor our services to meet your unique needs.Our goal is to provide you with the tools and strategies</p>
                    <p className="text-sm text-gray-400">
                        necessary to thrive in today's competitive digital landscape.Partner with us and experience the difference that expertise and dedication can make.
                </p>
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <button className="feature-card w-full h-[340px] mt-[20px] ml-[20px] pt-[40px] pb-[40px] bg-fuchsia-950 border border-gray-600 rounded-lg p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <div className="flex justify-center">
                        <img src="/Expertise.png" alt="Expertise" className="w-10 h-10"/>
                    </div>
                    <h3 className="text-lg font-semibold text-center mt-4">Expertise</h3>
                    <p className="text-center text-sm mt-2 text-gray-400">
                        With a team of highly skilled and certified
                            professionals,we bring years of
                          experience in delivering outstanding IT 
                         services.We stay updated with the latest
                           industry trends and best practices to 
                           provide our clients with cutting-edge 
                         solutions tailored to their specific needs.
                    </p>
                </button>

                <button className="feature-card w-full h-[340px] mt-[20px] ml-[20px] pt-[40px] pb-[40px] bg-fuchsia-950 border border-gray-600 rounded-lg p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <div className="flex justify-center">
                        <img src="/Technology.png" alt="Technology" className="w-10 h-10"/>
                    </div>
                    <h3 className="text-lg font-semibold text-center mt-4">Technology</h3>
                    <p className="text-center text-sm mt-2 text-gray-400">
                        We leverage the latest technology to
                       empower your business.Our state-of-the-
                        art tools and platform ensure seamless
                         integration,enhanced performance,and
                        robust security.We use the most reliable
                        and innovative technologies to keep your
                             business ahead of the curve.
                    </p>
                </button>

                <button className="feature-card w-full h-[340px] mt-[20px] ml-[20px] pt-[40px] pb-[40px] bg-fuchsia-950 border border-gray-600 rounded-lg p-6 transition duration-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <div className="flex justify-center">
                        <img src="/Results.png" alt="Results" className="w-10 h-10 mb-4"/>
                    </div>
                    <h3 className="text-lg font-semibold text-center mt-4">Results</h3>
                    <p className="text-center text-sm mt-2 text-gray-400">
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