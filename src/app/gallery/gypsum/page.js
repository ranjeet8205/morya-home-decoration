"use client";

import { useState } from "react";

export default function GYPSUMGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Gypsum Ceiling Designs
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {Array.from({ length: 14 }, (_, i) => (
          <img
            key={i}
            src={`/images/gypsum(${i + 1}).jpeg`}
            alt={`Gypsum ${i + 1}`}
            onClick={() => {
  setSelectedImage(`/images/gypsum(${i + 1}).jpeg`);
  setCurrentIndex(i);
}}
            className="w-full h-64 object-cover rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
          />
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Preview"
            className="max-w-[90%] max-h-[90%] rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
  onClick={(e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedImage(`/images/gypsum(${newIndex + 1}).jpeg`);
    }
  }}
  className="absolute left-8 top-1/2 -translate-y-1/2 text-white text-6xl font-bold hover:text-yellow-400"
>
  ❮
</button>

<button
  onClick={(e) => {
    e.stopPropagation();
    if (currentIndex < 13) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedImage(`/images/gypsum(${newIndex + 1}).jpeg`);
    }
  }}
  className="absolute right-8 top-1/2 -translate-y-1/2 text-white text-6xl font-bold hover:text-yellow-400"
>
  ❯
</button>
<button
  onClick={(e) => {
    e.stopPropagation();
    setSelectedImage(null);
  }}
  className="absolute top-5 right-8 z-50 text-white text-5xl font-bold hover:text-red-500 cursor-pointer"
>
  ×
</button>
<div className="absolute bottom-6 text-white text-xl font-semibold">
  {currentIndex + 1} / 14
</div>
        </div>
      )}

    </main>
  );
}