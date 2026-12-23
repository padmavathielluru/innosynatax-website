import React from 'react';
import type { ScreenPreview } from '../data/products';

interface Props {
  productName: string;
  preview: ScreenPreview;
}

// Illustrative phone screen drawn in CSS; not a screenshot of the real app.
const ScreenMockup: React.FC<Props> = ({ productName, preview }) => (
  <figure className="flex flex-col items-center">
    <div role="img" aria-label={`Concept screen for ${productName}`}
      className="w-40 rounded-[1.75rem] border-4 border-gray-700 bg-gray-950 p-3">
      <div className="mx-auto h-1.5 w-12 rounded-full bg-gray-700" />
      <p className="mt-3 text-xs font-semibold text-white">{preview.title}</p>
      {preview.rows.map((row) => (
        <div key={row} className="mt-2 flex items-center gap-2 rounded-lg bg-gray-800 p-2">
          <span className="h-4 w-4 shrink-0 rounded bg-blue-500/60" />
          <span className="text-[10px] text-gray-300">{row}</span>
        </div>
      ))}
      <div className="mt-3 rounded-lg bg-blue-600 py-1.5 text-center text-[10px] font-semibold text-white">{preview.action}</div>
    </div>
    <figcaption className="mt-2 text-[11px] text-gray-500">Concept preview</figcaption>
  </figure>
);

export default ScreenMockup;
