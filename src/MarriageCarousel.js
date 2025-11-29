import React, { useState, useEffect } from "react";
import "./MarriageCarousel.css";
import Header from "./Header";

const slides = [
  {
    text: "Marriage is the coming together of two hearts, two families, and endless blessings.",
    image: "https://knotsandmoons.com/wp-content/uploads/2022/10/Wedding-rituals-Knots-and-Moons-London.jpeg",
  },
  {
    text: "A family is built on love, trust, and shared dreams — celebrated through the union of souls.",
    image: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202408/a-scene-from-2013-film-yeh-jawani-hai-deewani-144424927-16x9_0.jpg?VersionId=blu7Np5lpUAb1YWJrII9SHMbv2_YJT3P&size=690:388",
  },
  {
    text: "Let us rejoice in the sacred bond of Subramanian & Bavatharani, surrounded by love and tradition.",
    image: "https://image-marketing.s3.ap-south-1.amazonaws.com/wp-content/uploads/2019/02/05125115/Indian_Marriage.jpg",
  },
];

function QuoteCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="quote-carousel-page"
      style={{
        backgroundImage: `url(${slides[current].image})`,
      }}
    >

      <Header></Header>

      <div className="quote-overlay">
        <div className="quote-container">
          <span className="quote-mark">“</span>
          <p className="quote-text">{slides[current].text}</p>
          <span className="quote-mark">”</span>
        </div>
      </div>
    </div>
  );
}

export default QuoteCarousel;

