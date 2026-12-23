import React, { useState } from 'react';
import "./OurService.css";
import SectionHeading from "./SectionHeading";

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
    <div className="flex w-full flex-col items-center">
      <SectionHeading
        title="Our"
        highlight="Services"
        subtitle="Explore our range of IT services designed to elevate your business to new heights: web design, market research, SEO and content marketing."
      />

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
                <div className="service-card-face card p-5 sm:p-6 md:p-8 text-center flex flex-col items-center justify-center">
                  <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-gray-700 flex items-center justify-center bg-gray-800 shrink-0">
                    <img src={service.img} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mt-4 sm:mt-5">{service.title}</h3>
                  <p className="mt-3 sm:mt-4 text-blue-400 text-sm sm:text-base">{service.teaser}</p>
                </div>

                {/* Back */}
                <div className="service-card-face service-card-back card p-4 sm:p-5 md:p-6 flex flex-col justify-center">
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
