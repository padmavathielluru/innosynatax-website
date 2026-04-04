import React from 'react';
import "./Footer.css";

const Footer: React.FC = () => {
    return(
        <footer className="footer text white px-6">
            <div className="footer-container max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                <div className='company-address'>
                    <div className='company-header flex items-center gap-8 ml-22 '>
                        <img src="/image 3.png" alt="image 3" className="company-logo w-15 h-15 mt-4" />
                        <h3 className='text-xl font-bold text-white mt-7 mb-8'>Innosyntax solution private limited</h3>
                    </div>
                    <p className='mt-[-3] text-gray-400 text-sm leading-relaxed ml-46'>
                    Lorem, ipsum dolor sit amet consectetur 
                    adipisicing elit. Maxime neque, fuga veniam 
                    culpa nostrum deleniti et dolorum? Dolorum 
                    enim quasi amet, autem officiis est nobis 
                    nesciunt? Quaerat labore officia quia.
                    </p>

                    <div className='social-icons flex gap-8 mt-4 ml-55'>
                        <img  src="/codex_linkedin.png" alt="linkedin" className='w-6 h-6 cursor-pointer'/>
                        <img src="/mdi_facebook.png" alt="facebook" className='w-6 h-6 cursor-pointer'/>
                        <img src="/ri_instagram-line.png" alt="instagram" className='w-6 h-6 cursor-pointer'/>
                        <img src="/ph_x-logo-fill.png" alt="logo" className='w-6 h-6 cursor-pointer'/>
                    </div>
                </div> 
                <div className='services text-white ml-35 '>
                    <h3 className='text-xl ml-20 font-bold text-white mt-5'>Our Services</h3>
                    <ul className='mt-6 space-y-2 ml-20  text-gray-400 text-sm'>
                        <li>Information System Strategy</li>                      
                        <li>Custom Software</li>
                        <li >Integration Services</li>
                        <li>Business Automation</li>
                        <li>Web, Ecommerce & Mobile Apps</li>
                        <li>Creative</li>
                    </ul>
                </div>   
                <div className='contact ml-40'>
                    <h3 className='text-xl text-white font-bold mt-5'>Contact Us</h3>
                    <ul className='mt-4 space-y-4 text-gray-400 text-sm'>
                        <li className='flex items-center gap-2'>
                        
                            info@innosyntaxsolution.com
                        </li>
                        <li className='flex items-center gap-2'>

                            9110792505 
                        </li>
                        <li className='flex items-start gap-2'>

                            <div>
                                Office Hours <br />
                                Monday-Friday 9 AM-7 PM IST
                            </div>
                        </li>
                    </ul>
                </div>      
            </div>
            <div className='copyright border-t border-gray-500 mt-10 pt-6 text-center text-gray-400 text-sm'>
                      @ 2022 Innosyntax Solution.All Rights Reserved  
            </div> 
        </footer>
    )
}
export default Footer;