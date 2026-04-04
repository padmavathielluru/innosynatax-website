import React from 'react';

const Hero: React.FC = () => {
    return (
        <>
            <div className="hero relative flex flex-1 flex-col justify-center text-white px-4 sm:px-8 md:px-16 lg:px-20 py-10 sm:py-14 md:py-16 w-full max-w-full min-h-0 min-w-0 box-border overflow-x-clip pb-28 sm:pb-24">
                <div className="max-w-4xl min-w-0 shrink-0">
                    {/* One h1 with block lines avoids h1/h2 margin collapse and tight line-height overlap on narrow viewports */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white break-words leading-snug sm:leading-tight flex flex-col gap-2 sm:gap-3">
                        <span className="block min-h-0">
                            Innovation{' '}
                            <span className="text-blue-500">IT Solutions</span>
                        </span>
                        <span className="block min-h-0 text-white">for Your Business</span>
                    </h1>
                    <p className='mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl'>
                        Unlock the full potential of your business with our advanced technology solutions. Our cutting-edge
                        services are designed to streamline your operations, enhance productivity, and drive innovation.
                    </p>
                    <button type="button" className='hero-button w-full max-w-[223px] min-h-[48px] h-[52px] mt-6 bg-blue-700 hover:bg-blue-500 active:bg-blue-600 text-white font-semibold rounded-xl flex items-center justify-center touch-manipulation'>
                        <span className='text-lg sm:text-xl font-semibold'>Send</span>
                    </button>
                </div>

                <div className='scroll-down absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 transform text-center px-2'>
                    <p className='text-gray-400 text-xs sm:text-sm mb-1'>Scroll to learn more</p>
                    <img src="/Arrow down-circle.png" alt="" className='w-6 sm:w-[25px] mx-auto block cursor-pointer' />
                </div>
            </div>
        </>
    );
};
export default Hero;
