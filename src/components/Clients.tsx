import React from 'react';
import "./Clients.css";

const Clients: React.FC = () => {
    return(
        <div className='clients-container py-10 sm:py-14 md:py-16 px-2 sm:px-4'>
            <div className='max-w-6xl mx-auto text-center px-2 sm:px-4'>
            <h2 className="clients-heading text-white text-center text-2xl sm:text-3xl md:text-4xl font-bold px-1 leading-tight">
                Introducing{' '}
                <span className='text-blue-500 font-bold'>MedVeda</span>
            </h2>
            <p className='clients-description mt-6 sm:mt-8 md:mt-10 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed'>
                MedVeda is our customer-facing wellness and health facilitation app—one place to explore services,
                stay on top of your goals, and connect with care when it&apos;s available in your region.
            </p>

            <div className='flex justify-center mt-8 sm:mt-12'>
                <div className='client-card w-full max-w-[540px] min-h-0 rounded-xl bg-gray-900 p-4 sm:p-6 md:p-8 shadow-xl ring-1 ring-gray-700 box-border text-left'>
                <div className='client-info flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mt-2 sm:mt-0 text-center sm:text-left'>
                        <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl bg-white/5 p-2 ring-1 ring-white/10">
                          <img src="/medveda_icon.svg" alt="MedVeda" className="h-full w-full object-contain" />
                        </div>
                    <div className='client-text min-w-0 flex-1'>
                        <h3 className='text-lg sm:text-xl font-bold text-white'>MedVeda</h3> 
                        <p className='text-blue-400 text-xs sm:text-sm mt-1 font-medium'>Customer app · Wellness &amp; care facilitation</p>
                   </div>
                   </div>   

                    <ul className="client-feedback mt-6 sm:mt-8 text-gray-400 text-sm leading-relaxed space-y-3 list-disc list-inside sm:list-outside sm:pl-5 marker:text-blue-500">
                      <li>Shop health categories, pharmacy, and curated products—plus discover health packages and offers.</li>
                      <li>Explore services, online courses, and &ldquo;meet our doctors&rdquo; when booking is enabled for your area.</li>
                      <li>Track targets and activity (steps, sleep, nutrition-style goals) to support everyday wellness habits.</li>
                      <li>Optional AI-assisted suggestions are <strong className="text-gray-300 font-semibold">non-clinical</strong>—not a diagnosis or prescription.</li>
                    </ul>

                    <p className="mt-6 text-xs text-gray-500 leading-relaxed border-t border-gray-700 pt-4">
                      MedVeda does not replace emergency care or in-person treatment. For emergencies, contact local emergency services.
                      Features vary by location; use the app for current availability and terms.
                    </p>

                </div>

            </div>
            </div>
        </div>
    )
}
export default Clients;
