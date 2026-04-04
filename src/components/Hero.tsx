import React from 'react';

const Hero: React.FC = () => {
    return (
        <>
            <div className="hero tex-white px-10 md:px-20 py-16">
                <div className="max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
                        Innovation <span className="text-blue-500">IT Solutions</span></h1>
                    {/* <br /> */}
                    <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
                        for Your Business
                    </h1>
                    <p className='mt-4 text-sm text-gray-400'>
                        Unlock the full potential of your business with our advanced technology solutions.Our cutting-edge</p>
                    <p className='text-sm text-gray-400'>
                        services are designed to streamline your operations,enhance productivity,and drive innovation.
                    </p>
                    <button className='hero-button w-[223px] h-[52px] mt-6 bg-blue-700 hover:bg-blue-500 text-white font-semibold rounded-[12px] flex items-center justify-center'>
                        <span className='text-xl font-semibold'>Send</span>
                    </button>
                </div>

                <div className='scroll-down absolute bottom-[14px] left-1/2 transform -translate-x-1/2 text-center'>
                    <p className='text-gray-400 text-sm mb-1'>Scroll to learn more</p>
                    <img src="/Arrow down-circle.png" alt="Scroll down" className='w-[25px] ml-15 cursor-pointer' />
                </div>
            </div>
        </>
    );
};
export default Hero;