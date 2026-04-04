import React from 'react';
import "./ContactUs.css";

const ContactUs: React.FC = () => {
    return(
        <div className="container flex flex-col md:flex-row items-center justify-center min-h-screen gap-32">
            <div className='contact-text text-white w-[374px] h-[212px] ml-10'>
                <h1 className='heading text-3xl font-bold mb-8 md:mb-0'>
                   <p> Let's <span className='highlight text-blue-500'>Connect!</span> We're</p> 
                    <p> We're Just a Click Away</p> 
                </h1>
                <p className="description text-sm mt-6 text-gray-400">
                We're ready to help you navigate the digital 
                landscape. Whether you have a question, need
                support, or are interested in exploring our services,
                we'd love to hear from you!
                </p>
            </div>
            <div className='contact-form w-[620px] h-[520px] border border-gray-500 rounded-[20px] p-[30px] bg-gray-900'>
                <h2 className='form-title text-blue-400 text-xl font-semibold text-center'>Get in Touch</h2>
                <p className='form-subtitle mt-2 text-gray-400 text-sm text-center'>We're available 24/7</p>

                <form className='form mt-8 space-y-4'>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className='input text-sm w-full p-3 bg-gray-800 text-white rounded-md'
                    />
                    <input
                      type="text"
                      placeholder="Your Contact Number"
                      className='input text-sm w-full p-3 bg-gray-800 text-white rounded-md'
                      />
                      <input
                       type="email"
                       placeholder="Your Email"
                       className='input text-sm w-full p-3 bg-gray-800 text-white rounded-md'
                        />
                        <textarea
                        placeholder="How can we help you?"
                        className='input text-sm w-full p-3 bg-gray-800 text-white rounded-md'
                        rows={4}></textarea>

                        <button className='submit-button w-[200px] h-[45px] gap-[10px] ml-45  px-[24px] py-[27px] rounded-[12px] bg-blue-500 hover:bg-blue-600 text-white font-semibold flex items-center justify-center'>
                           Send 
                        </button>
                </form>
            </div>
        </div>
    );
};
export default ContactUs;
