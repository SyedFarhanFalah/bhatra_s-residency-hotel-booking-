import React from 'react';

interface GallerySliderProps {
  images: string[];
}

const GallerySlider: React.FC<GallerySliderProps> = ({ images }) => {
  if (!images || images.length === 0) {
    return null;
  }

  // Duplicate images for a seamless loop
  const duplicatedImages = [...images, ...images];

  return (
    <div
      className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]"
    >
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 animate-scroll hover:[animation-play-state:paused]">
        {duplicatedImages.map((src, index) => (
          <li key={index}>
            <img
              src={src}
              alt={`Gallery image scroll ${index + 1}`}
              className="w-80 max-w-none h-56 object-cover rounded-lg shadow-lg"
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GallerySlider;