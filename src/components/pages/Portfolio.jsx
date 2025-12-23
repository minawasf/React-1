import React, { useState } from 'react';
export default function Portfolio() {
  const images = [
    "https://routeegy.github.io/startFramework/assets/images/poert1.png",
    "https://routeegy.github.io/startFramework/assets/images/port2.png",
    "https://routeegy.github.io/startFramework/assets/images/port3.png",
    "https://routeegy.github.io/startFramework/assets/images/poert1.png",
    "https://routeegy.github.io/startFramework/assets/images/port2.png",
    "https://routeegy.github.io/startFramework/assets/images/port3.png",
  ];
  const [selectedImg, setSelectedImg] = useState(null);

    return (
    <div className="portfolio py-5 mt-5">
      <div className="container">
        <div className="text-center text-secondary-custom">
          <h2 className="text-uppercase fw-bolder fs-1 mb-3">portfolio component</h2>
          <div className="star-divider">
            <div className="line"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line"></div>
          </div>
        </div>
        <div className="row g-5 mt-2">
          {images.map((src, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="portfolio-item rounded-3" onClick={() => setSelectedImg(src)}>
                <img src={src} alt="portfolio" className="w-100 rounded-3" />
                <div className="layer rounded-3">
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

{selectedImg && (
        <div 
          className="modal-container position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
        style={{ backgroundColor: 'rgba(13, 110, 253, 0.25)', zIndex: 9999 }}
          onClick={() => setSelectedImg(null)}
        >
           <img 
            src={selectedImg} 
            alt="selected" 
            className="w-50" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
}