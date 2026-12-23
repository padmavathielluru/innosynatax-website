import React from 'react';

const Hero: React.FC = () => {
    return (
        <>
            <div className="relative flex w-full flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 pb-28">
                <div className="max-w-4xl min-w-0 shrink-0">
                    {/* One h1 with block lines avoids h1/h2 margin collapse and tight line-height overlap on narrow viewports */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white break-words leading-snug sm:leading-tight flex flex-col gap-2 sm:gap-3">
                        <span className="block min-h-0">
                            Innovation{' '}
                            <span className="text-gradient">IT Solutions</span>
                        </span>
                        <span className="block min-h-0 text-white">for Your Business</span>
                    </h1>
                    <p className='mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl'>
                        Unlock the full potential of your business with our advanced technology solutions. Our cutting-edge
                        services are designed to streamline your operations, enhance productivity, and drive innovation.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#contact" className="btn btn-primary">Contact Us</a>
                        <a href="#products" className="btn btn-ghost">View Products</a>
                    </div>
                </div>

                <div className='scroll-down absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 transform text-center px-2'>
                    <p className='text-gray-400 text-xs sm:text-sm mb-1'>Scroll to learn more</p>
                    <a href="#about" aria-label="Scroll to About Us"><img src="/Arrow down-circle.png" alt="" className="w-6 mx-auto block" /></a>
                </div>
            </div>
        </>
    );
};
export default Hero;
