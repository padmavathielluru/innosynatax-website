import React from 'react';
import ScreenMockup from './ScreenMockup';
import { products } from '../data/products';

const Products: React.FC = () => (
  <div className="text-white py-10 sm:py-14 md:py-16 w-full max-w-5xl mx-auto px-4 sm:px-6 box-border text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
      Our <span className="text-blue-500">Products</span>
    </h2>
    <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
      Ideas we are building into products of our own.
    </p>
    <ul className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 text-left">
      {products.map((product) => (
        <li key={product.name} className="flex flex-col rounded-xl bg-neutral-900 border border-gray-700 p-5 sm:p-6">
          <ScreenMockup productName={product.name} preview={product.preview} />
          <span className="mt-5 self-start rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">{product.status}</span>
          <h3 className="mt-4 text-lg sm:text-xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">{product.description}</p>
          {product.link && (
            <a href={product.link.href} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-blue-400 hover:underline">{product.link.label}</a>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export default Products;
