import React from 'react';

interface Props {
  title: string;
  highlight: string;
  subtitle?: React.ReactNode;
}

const SectionHeading: React.FC<Props> = ({ title, highlight, subtitle }) => (
  <div className="mx-auto max-w-3xl text-center">
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
      {title} <span className="text-gradient">{highlight}</span>
    </h2>
    {subtitle && <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-400">{subtitle}</p>}
  </div>
);

export default SectionHeading;
