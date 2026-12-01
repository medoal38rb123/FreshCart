"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageGalleryProps = { title: string; imageCover: string; images: string[] };

export default function ProductImageGallery({ title, imageCover, images }: ProductImageGalleryProps) {
  const gallery = [...new Set([imageCover, ...images].filter(Boolean))];
  const [selectedImage, setSelectedImage] = useState(imageCover);

  return (
    <div className="grid gap-3 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-4">
      <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col" aria-label="Product images">
        {gallery.map((image, index) => (
          <button key={`${image}-${index}`} type="button" onClick={() => setSelectedImage(image)} aria-label={`Show ${title} image ${index + 1}`} aria-pressed={selectedImage === image} className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-white p-2 ${selectedImage === image ? "border-[#10ae58] ring-1 ring-[#10ae58]" : "border-[#e6e9ed] hover:border-[#9bd8b5]"}`}>
            <Image src={image} alt="" fill sizes="80px" className="object-contain p-1" />
          </button>
        ))}
      </div>
      <div className="relative order-1 aspect-square overflow-hidden rounded-2xl bg-[#f8f9fa] sm:order-2">
        <Image key={selectedImage} src={selectedImage} alt={title} fill priority sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 640px" className="object-contain p-8 sm:p-12" />
      </div>
    </div>
  );
}
