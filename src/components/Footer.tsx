import React from 'react';
import "./Footer.css";

const Footer: React.FC = () => {
    return(
        <footer className="footer text-white px-4 sm:px-6 py-8 sm:py-10 w-full max-w-full box-border overflow-x-hidden">
            <div className="footer-container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">

                <div className='company-address'>
                    <div className='company-header flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 md:gap-8'>
                        <img src="/image 3.png" alt="" className="company-logo w-12 h-12 sm:w-14 sm:h-14 mt-2 sm:mt-4 shrink-0 object-contain" />
                        <h3 className='text-base sm:text-lg md:text-xl font-bold text-white mt-4 mb-4 sm:mb-6 md:mb-8 leading-tight text-center md:text-left'>Innosyntax solution private limited</h3>
                    </div>
                    <p className='mt-1 text-gray-400 text-xs sm:text-sm leading-relaxed text-center md:text-left'>
                        Innosyntax Solution is an IT products and services company that helps
                        organizations design, build, and run reliable digital systems—from strategy
                        and custom software to integrations, automation, and modern web, ecommerce,
                        and mobile experiences. We partner with you to turn technology into measurable
                        business outcomes.
                    </p>

                    <div className='social-icons flex flex-wrap justify-center md:justify-start gap-6 sm:gap-8 mt-4'>
                        <a href="#" className="p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="LinkedIn"><img  src="/codex_linkedin.png" alt="" className='w-6 h-6'/></a>
                        <a href="#" className="p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Facebook"><img src="/mdi_facebook.png" alt="" className='w-6 h-6'/></a>
                        <a href="#" className="p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Instagram"><img src="/ri_instagram-line.png" alt="" className='w-6 h-6'/></a>
                        <a href="#" className="p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="X"><img src="/ph_x-logo-fill.png" alt="" className='w-6 h-6'/></a>
                    </div>
                </div> 
                <div className='services text-white md:pl-2 lg:pl-4 text-center md:text-left'>
                    <h3 className='text-lg sm:text-xl font-bold text-white mt-2 md:mt-5'>Our Services</h3>
                    <ul className='mt-4 sm:mt-6 space-y-2 text-gray-400 text-xs sm:text-sm'>
                        <li>Information System Strategy</li>                      
                        <li>Custom Software</li>
                        <li>Integration Services</li>
                        <li>Business Automation</li>
                        <li>Web, Ecommerce &amp; Mobile Apps</li>
                        <li>Creative</li>
                    </ul>
                </div>   
                <div className='contact md:pl-2 lg:pl-4 text-center md:text-left md:col-span-2 lg:col-span-1'>
                    <h3 className='text-lg sm:text-xl text-white font-bold mt-2 md:mt-5'>Contact Us</h3>
                    <ul className='mt-4 space-y-3 sm:space-y-4 text-gray-400 text-xs sm:text-sm break-words'>
                        <li>
                            <a href="mailto:info@innosyntaxsolutions.com" className="hover:text-white underline-offset-2 hover:underline">info@innosyntaxsolutions.com</a>
                        </li>
                        <li>
                            <a href="tel:9110792505" className="hover:text-white">9110792505</a>
                        </li>
                        <li>
                            <div>
                                Office Hours <br />
                                Monday–Friday 9 AM–7 PM IST
                            </div>
                        </li>
                    </ul>
                </div>      
            </div>
            <div className='copyright border-t border-gray-500 mt-8 sm:mt-10 pt-5 sm:pt-6 text-center text-gray-400 text-xs sm:text-sm px-2'>
                      © 2022 Innosyntax Solution. All Rights Reserved  
            </div> 
        </footer>
    )
}
export default Footer;
