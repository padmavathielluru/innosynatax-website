import React from "react";
import SectionHeading from "./SectionHeading";

const highlights = [
  { icon: '/Expertise.png', title: 'Expertise', text: 'With a team of highly skilled and certified professionals, we bring years of experience in delivering outstanding IT services. We stay updated with the latest industry trends and best practices to provide our clients with cutting-edge solutions tailored to their specific needs.' },
  { icon: '/Technology.png', title: 'Technology', text: 'We leverage the latest technology to empower your business. Our state-of-the-art tools and platform ensure seamless integration, enhanced performance, and robust security. We use the most reliable and innovative technologies to keep your business ahead of the curve.' },
  { icon: '/Results.png', title: 'Results', text: 'We have successfully helped numerous businesses transform their ideas, enhance their customer experiences, and achieve their goals. We pride ourselves on delivering tangible results that make a difference to your business.' },
];

const AboutUs: React.FC = () => (
  <div className="mx-auto max-w-6xl">
    <SectionHeading
      title="About"
      highlight="Us"
      subtitle="We specialize in offering top-notch IT solutions, including web design, market research, SEO services, and content marketing. We tailor our services to meet your unique needs, and support your success every step of the way."
    />
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
      {highlights.map((item) => (
        <div key={item.title} className="card card-hover p-6 sm:p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            <img src={item.icon} alt="" className="h-8 w-8 object-contain" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-400">{item.text}</p>
        </div>
      ))}
    </div>
  </div>
);

export default AboutUs;
