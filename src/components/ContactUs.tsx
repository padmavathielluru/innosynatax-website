import React from 'react';
import "./ContactUs.css";

const ContactUs: React.FC = () => {
    return(
        <div className="container flex flex-col lg:flex-row items-stretch lg:items-center justify-center py-10 sm:py-14 md:py-16 lg:min-h-0 gap-8 md:gap-12 lg:gap-16 xl:gap-24 px-4 sm:px-6 w-full max-w-7xl mx-auto box-border">
            <div className='contact-text text-white w-full max-w-[374px] lg:max-w-[400px] shrink-0 mx-auto lg:mx-0 text-center lg:text-left'>
                <h1 className='heading text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight'>
                   <span className="block">Let&apos;s <span className='highlight text-blue-500'>Connect!</span></span>
                    <span className="block mt-1">We&apos;re Just a Click Away</span>
                </h1>
                <p className="description text-sm sm:text-base mt-4 text-gray-400 leading-relaxed">
                We&apos;re ready to help you navigate the digital 
                landscape. Whether you have a question, need
                support, or are interested in exploring our services,
                we&apos;d love to hear from you!
                </p>
            </div>
            <div className='contact-form w-full max-w-[620px] min-h-0 border border-gray-500 rounded-2xl p-5 sm:p-6 md:p-8 bg-gray-900 box-border mx-auto lg:mx-0'>
                <h2 className='form-title text-blue-400 text-lg sm:text-xl font-semibold text-center'>Get in Touch</h2>
                <p className='form-subtitle mt-2 text-gray-400 text-xs sm:text-sm text-center'>We&apos;re available 24/7</p>

                <form className='form mt-6 sm:mt-8 space-y-3 sm:space-y-4' onSubmit={(e) => e.preventDefault()}>
                    <input
                      type="text"
                      placeholder="Your Name"
                      autoComplete="name"
                      className='input text-base w-full min-h-[48px] px-3 py-3 bg-gray-800 text-white rounded-lg border border-transparent focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                    />
                    <input
                      type="tel"
                      placeholder="Your Contact Number"
                      autoComplete="tel"
                      className='input text-base w-full min-h-[48px] px-3 py-3 bg-gray-800 text-white rounded-lg border border-transparent focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                      />
                      <input
                       type="email"
                       placeholder="Your Email"
                       autoComplete="email"
                       className='input text-base w-full min-h-[48px] px-3 py-3 bg-gray-800 text-white rounded-lg border border-transparent focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                        />
                        <textarea
                        placeholder="How can we help you?"
                        className='input text-base w-full min-h-[120px] px-3 py-3 bg-gray-800 text-white rounded-lg resize-y border border-transparent focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                        rows={4}></textarea>

                        <button type="submit" className='submit-button w-full sm:w-[200px] min-h-[48px] h-12 sm:h-[45px] mx-auto lg:mx-0 px-6 rounded-xl bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold flex items-center justify-center touch-manipulation'>
                           Send 
                        </button>
                </form>
            </div>
        </div>
    );
};
export default ContactUs;
