import React from 'react';
import SectionHeading from './SectionHeading';

const stats = [
  { value: '100+', label: 'Successful Projects' },
  { value: '98%', label: 'Satisfied Clients' },
  { value: '10+', label: 'Years of Experience' },
];

const Testimonials: React.FC = () => (
  <div className="mx-auto max-w-5xl">
    <SectionHeading
      title="Technology can"
      highlight="transform our world"
      subtitle="That's why we're committed to offering cutting-edge IT solutions for businesses of all sizes. Our experienced team is here to help you achieve your objectives and excel in the rapidly changing digital space!"
    />
    <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
      {stats.map((stat) => (
        <div key={stat.label} className="card flex flex-col-reverse p-8">
          <dt className="mt-2 text-sm text-gray-400">{stat.label}</dt>
          <dd className="text-4xl md:text-5xl font-bold text-gradient">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default Testimonials;
