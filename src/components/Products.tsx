import React from 'react';
import SectionHeading from './SectionHeading';
import { products } from '../data/products';

const Products: React.FC = () => (
  <div className="mx-auto w-full max-w-6xl">
    <SectionHeading title="Our" highlight="Products" subtitle="Ideas we are building into products of our own." />
    <ul className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
      {products.map((product) => (
        <li key={product.name} className="card card-hover flex flex-col p-6 sm:p-7">
          <span className="self-start rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">{product.status}</span>
          <h3 className="mt-4 text-lg sm:text-xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">{product.description}</p>
          {product.points && (
            <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-gray-400 leading-relaxed marker:text-blue-500">
              {product.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
          {product.note && <p className="mt-3 border-t border-gray-700 pt-3 text-xs text-gray-500">{product.note}</p>}
          {product.link && (
            <a href={product.link.href} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-blue-400 hover:underline">{product.link.label}</a>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export default Products;
