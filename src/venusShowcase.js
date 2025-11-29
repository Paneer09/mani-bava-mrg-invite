// import React, { useEffect } from "react";
// import "./VenueShowcase.css";

// const moments = [
//   {
//     title: "Engagement Ceremony",
//     text: "A beautiful beginning of their forever journey.",
//     image:
//       "https://media.gettyimages.com/id/1210569508/video/bride-and-groom-exchanging-wedding-rings-in-wedding-ceremony.jpg?s=640x640&k=20&c=_JWWYf4InhBzs6TIT1WZ-NZRpbGkfCvYFEX2E35tcZQ=",
//     timing: "9th Dec Evening 6.00 PM",
//     location: "Sivagami Ammal Thirumanamandapam, Vadesery",
//     button: "View Location",
//     mapUrl:"https://maps.app.goo.gl/kqN4jNFeD2FZYUDr9"
//   },
//   {
//     title: "Marriage Celebration",
//     text: "A sacred union blessed with love and tradition.",
//     image:
//       "https://media-cdn.tripadvisor.com/media/photo-s/0b/d7/ce/11/kumaracoil-murugan-temple.jpg",
//     timing: "10th Dec - 9.30 AM",
//     location: "Kumarakovil Murugan Temple",
//     button: "View Location",
//     mapUrl:"https://maps.app.goo.gl/Hv1cyXiGGBdoDt1h7"
//   },
//   {
//     title: "Hospitality & Feast",
//     text: "A grand feast celebrating togetherness and joy.",
//     image:
//       "https://i.ytimg.com/vi/ujcnxuHUdZ4/hq720.jpg",
//     timing: "11.00 AM",
//     location: "Sivagami Ammal Thirumanamandapam, Vadesery",
//     button: "View Location",
//     mapUrl:"https://maps.app.goo.gl/kqN4jNFeD2FZYUDr9"
//   },
// ];

// export default function VenueShowcase() {
//   useEffect(() => {
//     const cards = document.querySelectorAll(".venue-card");

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("show");
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     cards.forEach((card) => observer.observe(card));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="venue-section">
//       <h1 className="main-title">Blissful Wedding Moments</h1>

//       <div className="cards-wrapper">
//         {moments.map((item, index) => (
//           <article className="venue-card" key={index}>
//             <div className="image-box">
//               <img src={item.image} alt={item.title} />
//             </div>

//             <div className="venue-content">
//               <h2>{item.title}</h2>
//               <p className="description">{item.text}</p>
//               <span className="time">{item.timing}</span>
//               <p className="location">{item.location}</p>

//               <button className="venue-btn"  onClick={() => window.open(item.mapUrl, "_blank")}>
//                 {item.button}
//               </button>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }


import React, { useEffect, useRef } from "react";
import "./VenueShowcase.css";

const moments = [
  {
    title: "Engagement Ceremony",
    text: "A beautiful beginning of their forever journey.",
    image:
      "https://media.gettyimages.com/id/1210569508/video/bride-and-groom-exchanging-wedding-rings-in-wedding-ceremony.jpg?s=640x640&k=20&c=_JWWYf4InhBzs6TIT1WZ-NZRpbGkfCvYFEX2E35tcZQ=",
    timing: "9th Dec Evening 6.00 PM",
    location: "Sivagami Ammal Thirumanamandapam, Vadesery",
    button: "View Location",
    mapUrl:"https://maps.app.goo.gl/kqN4jNFeD2FZYUDr9"
  },
  {
    title: "Marriage Celebration",
    text: "A sacred union blessed with love and tradition.",
    image:
      "https://media-cdn.tripadvisor.com/media/photo-s/0b/d7/ce/11/kumaracoil-murugan-temple.jpg",
    timing: "10th Dec - 9.30 AM",
    location: "Kumarakovil Murugan Temple",
    button: "View Location",
    mapUrl:"https://maps.app.goo.gl/Hv1cyXiGGBdoDt1h7"
  },
  {
    title: "Hospitality & Feast",
    text: "A grand feast celebrating togetherness and joy.",
    image:
      "https://i.ytimg.com/vi/ujcnxuHUdZ4/hq720.jpg",
    timing: "10th Dec - 11.00 AM",
    location: "Sivagami Ammal Thirumanamandapam, Vadesery",
    button: "View Location",
    mapUrl:"https://maps.app.goo.gl/kqN4jNFeD2FZYUDr9"
  },
];

export default function VenueShowcase() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="venue-section">
      <h1 className="main-title">Blissful Wedding Moments</h1>

      <div className="cards-wrapper">
        {moments.map((item, index) => (
          <article
            className="venue-card"
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
          >
            <div className="image-box">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="venue-content">
              <h2>{item.title}</h2>
              <p className="description">{item.text}</p>
              <span className="time">{item.timing}</span>
              <p className="location">{item.location}</p>

              <a
                href={item.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="venue-btn"
              >
                {item.button}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
