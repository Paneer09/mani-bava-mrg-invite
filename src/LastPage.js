import React, { useState, useEffect } from "react";
import "./LastPage.css";

// Example slides
const slides = [
  {
    image: "https://t3.ftcdn.net/jpg/08/39/31/16/360_F_839311626_GMGJ5im870RQY26eZELQi0onr7zWsg6K.jpg",
    text: "We are thrilled to invite you to our special day."
  },
  {
    image: "https://png.pngtree.com/png-vector/20220528/ourmid/pngtree-set-of-colorful-wedding-doodle-cartoon-objects-in-vector-format-vector-png-image_46583900.jpg",
    text: "Your presence will make our celebration complete."
  },
  {
    image: "https://media.istockphoto.com/id/1391610290/vector/hindu-wedding-card-design-with-shubh-vivah-wedding-knot-hindu-wedding-tradional-element.jpg?s=612x612&w=0&k=20&c=lHOGjoV2IzgdagcKI8I_gcVm94KTmS-w6qGqysv8hqc=",
    text: "Join us for a memorable experience full of love and joy."
  },
  {
    image: "https://thumbs.dreamstime.com/b/beautiful-wedding-couple-colorful-ai-generated-sketch-illustration-308059679.jpg",
    text: "Celebrate with us and create unforgettable moments together."
  },
  {
    image: "https://thumbs.dreamstime.com/b/tamil-wedding-couple-traditional-attire-396069905.jpg",
    text: "We can’t wait to share this beautiful day with you!"
  }
];

export default function ImageTextCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000); // change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`carousel-slide ${
            index === currentIndex ? "active" : ""
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay"></div>
          <div className="slide-text">
            <p>{slide.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
