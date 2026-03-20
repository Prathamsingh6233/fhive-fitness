import { X } from "lucide-react";
import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const photos = [
  {
    src: "/assets/uploads/unnamed-10.webp",
    alt: "Fhive Fitness neon sign at night",
    tall: true,
  },
  {
    src: "/assets/uploads/unnamed-1--9.webp",
    alt: "Green wall reception area",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-3--4.jpg",
    alt: "Gym entrance with warm lighting",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-6--2.jpg",
    alt: "Man training on cable machine",
    tall: true,
  },
  {
    src: "/assets/uploads/unnamed-1--8.jpg",
    alt: "Green gym machine with trainer",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-4--3.jpg",
    alt: "Cardio room with bikes",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-5--5.jpg",
    alt: "Row of spinning bikes",
    tall: true,
  },
  {
    src: "/assets/uploads/unnamed-7--1.jpg",
    alt: "Close-up legs and shoes in gym",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-2--7.webp",
    alt: "Treadmill cardio room",
    tall: false,
  },
  {
    src: "/assets/uploads/unnamed-2--6.jpg",
    alt: "Yoga equipment on floor",
    tall: false,
  },
];

export default function GallerySection() {
  const { ref, isVisible } = useScrollReveal();
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-gym-dark relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-block px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
              Photo Gallery
            </span>
          </div>
          <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground leading-none">
            EXPERIENCE THE <span className="text-lime">HIVE</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className={`group relative w-full break-inside-avoid rounded-xl overflow-hidden border border-gym-border hover:border-lime/50 transition-all duration-300 hover:shadow-lime-sm ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
              onClick={() => setLightbox(photo.src)}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  photo.tall ? "h-64 md:h-80" : "h-40 md:h-48"
                }`}
              />
              <div className="absolute inset-0 bg-lime/0 group-hover:bg-lime/10 transition-all duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          data-ocid="gallery.modal"
        >
          <button
            type="button"
            className="absolute top-4 right-4 w-10 h-10 bg-gym-card rounded-full flex items-center justify-center border border-lime/30 hover:border-lime transition-colors"
            onClick={() => setLightbox(null)}
            data-ocid="gallery.close_button"
            aria-label="Close gallery"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
          <img
            src={lightbox}
            alt="Selected gym"
            className="max-w-full max-h-[90vh] rounded-xl object-contain"
          />
        </div>
      )}
    </section>
  );
}
