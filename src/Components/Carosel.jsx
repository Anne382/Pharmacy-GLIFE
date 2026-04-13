import React, { useState, useEffect } from "react";
import "./Carousel.css";

const slides = [
  {
    title: "Quality Medicines",
    text: "Get genuine and affordable medicines delivered to you.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88"
  },
  {
    title: "Health Essentials",
    text: "Shop vitamins, supplements, and personal care products.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
  },
  {
    title: "Fast Delivery",
    text: "We deliver your prescriptions quickly and safely.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde"
  }
];


  const [current, setCurrent] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + slides.length) % slides.length);
  };

  return (
    <div className="carousel">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={index === current ? "slide active" : "slide"}
        >
          {index === current && (
            <>
              <img src={slide.image} alt={slide.title} />
              <div className="content">
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
                <button>Shop Now</button>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Controls */}
      <button className="prev" onClick={prevSlide}>❮</button>
      <button className="next" onClick={nextSlide}>❯</button>
    </div>
  );

export default Carousel