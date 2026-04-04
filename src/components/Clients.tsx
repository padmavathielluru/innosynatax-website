import React from 'react';
import "./Clients.css";

const clients:React.FC = () => {
    return(
        <div className='clients-container py-16'>
            <div className='max-w-6xl mx-auto test-center px-4'>
            <h2 className="clients-heading text-white text-center text-3xl font-bold">
                Here from Our 
                <span className='text-blue-500 font-bold'> Happy Clients</span>
            </h2>
            <p className='clients-description mt-10 text-gray-400 text-sm pl-16'>
            Read about how our clients have benefited from our services. Their words reflect the trust and satisfaction that define our client relationships.
            </p>

            <div className='flex justify-center mt-12'>
                <div className='client-card w-[498px] h-[374.35px] rounded-xl bg-gray-900 p-6 shadow-xl ring-1 ring-gray-700 '>
                <div className='client-info flex items-center gap-8 ml-8 mt-10  '>
                        <img src="/Ellipse 8.png" alt="Ellipse" className="w-20 h-20" />   
                    <div className='client-text ml-31'>
                        <h3 className='text-xl font-bold text-white'>Aleena Thomas</h3> 
                        <p className='text-gray-400 text-sm'>Operations Manager at Digital Solutions Ltd.</p>
                   </div>
                   </div>   
                    <p className='client-feedback mt-13 text-gray-400'>
                    Choosing Innosolutions for our IT services was one of the best 
                    decisions we've made. Their tailored solutions perfectly 
                    addressed our unique challenges.Their team is always                                                                      
                    available to provide guidance and support. Soo  happy that I
                    chose them
                    </p>

                </div>

            </div>
            </div>
        </div>
    )
}
export default clients;