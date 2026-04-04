import React, { useState } from 'react';
import "./OurService.css";

type ServiceItem = {
  title: string;
  teaser: string;
  img: string;
  /** Shown on the back after flip */
  detail: string;
};

const serviceList: ServiceItem[] = [
  {
    title: 'Market Research',
    teaser: 'Know more',
    img: '/slide-search.png',
    detail:
      'We study your industry, competitors, and customers so decisions are grounded in data—not guesswork. Our work includes market sizing, trend analysis, customer and user research, and actionable recommendations you can use for product, pricing, and go-to-market plans.',
  },
  {
    title: 'Website Design',
    teaser: 'Know more',
    img: '/ion_images-outline.png',
    detail:
      'We design and build responsive, accessible websites that reflect your brand and convert visitors into leads. From information architecture and UX flows to modern UI, performance, and mobile-first layouts, we focus on clarity, speed, and a seamless experience across devices.',
  },
  {
    title: 'SEO Services',
    teaser: 'Know more',
    img: '/solar_graph.png',
    detail:
      'We improve how search engines—and people—find you. Our SEO covers technical health, on-page structure, content alignment with intent, and sustainable growth tactics. We set up measurement so you can see rankings, traffic, and conversions improve over time.',
  },
  {
    title: 'Content Marketing',
    teaser: 'Know more',
    img: '/radix-icons_rocket.png',
    detail:
      'We help you plan and produce content that educates, builds trust, and supports your sales funnel—blogs, landing copy, campaigns, and social-ready assets. Strategy ties every piece to business goals: awareness, engagement, and repeatable lead generation.',
  },
];

const Services: React.FC = () => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleFlip = (index: number) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  return (
    <div className="text-white py-8 sm:py-12 md:py-14 flex flex-col items-center w-full max-w-full px-3 sm:px-4 box-border">
      <div className="our-service text-center w-full max-w-4xl min-h-[46px] mt-0 sm:mt-2">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Our <span className="text-blue-700">Services</span>
        </h2>
      </div>

      <div className="text-center w-full max-w-5xl min-h-[88px] mt-3 px-2">
        <p className="text-lg sm:text-xl md:text-2xl font-semibold leading-snug">
          Explore our comprehensive range of IT services designed to elevate your business to new heights.
        </p>
      </div>

      <div className="text-center mt-4 max-w-3xl mx-auto px-2">
        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
          We offer a wide range of IT solutions crafted to help your business succeed. Our services include innovative web design to
          craft visually appealing and user-friendly websites, in-depth market research to provide you with key insights, powerful SEO
          services to enhance your online visibility, and compelling content marketing to engage and retain your audience.
        </p>
      </div>

      <div className="text-center mt-3 max-w-3xl mx-auto px-2">
        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
          We are committed to delivering excellence and helping you achieve your business objectives with our
          expertise and dedication. Let us be your partner in success!
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-gray-500 max-w-md px-2">
        Tap a card to read more; tap again to return to the overview.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 mx-auto mt-4 sm:mt-6 gap-4 sm:gap-5 md:gap-6 w-full max-w-5xl px-1 sm:px-2 box-border">
        {serviceList.map((service, index) => {
          const isFlipped = flippedIndex === index;
          return (
            <div
              key={service.title}
              className="service-flip-scene cursor-pointer touch-manipulation rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              onClick={() => handleFlip(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleFlip(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isFlipped}
              aria-label={`${service.title}. ${isFlipped ? 'Showing details. Activate to go back.' : 'Activate to show details.'}`}
            >
              <div className={`service-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front */}
                <div className="service-card-face bg-neutral-900 border border-gray-900 shadow-lg hover:shadow-blue-500 transition-shadow p-5 sm:p-6 md:p-8 text-center flex flex-col">
                  <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-gray-700 flex items-center justify-center bg-gray-800 shrink-0">
                    <img src={service.img} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mt-4 sm:mt-5">{service.title}</h3>
                  <p className="mt-3 sm:mt-4 text-blue-400 text-sm sm:text-base">{service.teaser}</p>
                </div>

                {/* Back */}
                <div className="service-card-face service-card-back bg-neutral-900 border border-gray-700 shadow-lg p-4 sm:p-5 md:p-6 flex flex-col justify-center">
                  <h3 className="text-base sm:text-lg font-semibold text-blue-400 mb-2 sm:mb-3 text-center sm:text-left">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{service.detail}</p>
                  <p className="mt-3 text-xs text-gray-500 text-center sm:text-left">Tap to flip back</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
