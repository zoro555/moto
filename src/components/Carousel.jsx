import React, { useState } from 'react';

const features = [
  ['105', 'lbs', 'Net Weight'],
  ['26', 'mph', 'Top Speed'],
  ['38', 'miles', 'Max Range'],
  ['89', 'nm', 'Max Torques'],
  ['22%', 'slope', 'Hill Climbing'],
  ['2x', '', 'Hydraulic Disc'],
];

const Carousel = () => {
  const [i, set] = useState(0);
  const next = () => set((i + 1) % features.length);
  const prev = () => set((i - 1 + features.length) % features.length);

  return (
    <div className="carousel container">
      <button className='left' onClick={prev}>&lt;</button>
      {features.slice(i, i + 4).concat(features.slice(0, Math.max(0, i + 4 - features.length)))
        .map(([v, u, l], k) => (
          <div key={k} className="card">
            <h2>{v} <span>{u}</span></h2>
            <p>{l}</p>
          </div>
        ))}
      <button className='right' onClick={next}>&gt;</button>
    </div>
  );
};

export default Carousel;
