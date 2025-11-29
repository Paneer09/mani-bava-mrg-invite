import React from 'react';
import './Opening.css';


function Opening() {
  return (
    
    <div className="opening-page">

      
      <div className="opening-content">

        {/* Bride & Groom Names */}
        <h1 className="cursive">Subramanian & Bavatharani</h1>

        {/* Marriage & function details */}
        <p className="details">
          <strong>Marriage:</strong> 10th December 9.00AM @ Kumarakovil
        </p><br></br>

        {/* Location Button */}
        <a
          href="https://www.google.com/maps/place/Kumarakovil"
          target="_blank"
          rel="noopener noreferrer"
          className="venue-btn"
        >
          📍Location
        </a>

        {/* Family regards */}
        <p className="family-regards">
          With love and warm regards,
          The Chellamani Family
        </p>

      </div>
    </div>
  );
}

export default Opening;
