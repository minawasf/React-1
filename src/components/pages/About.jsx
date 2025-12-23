import React from 'react';

export default function About() {
  return (
    <div className="about bg-main text-white d-flex align-items-center justify-content-center py-5" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <div className="container">
        <div className="text-center">
          <h2 className="text-uppercase fw-bolder fs-1 mb-3">about component</h2>
          <div className="star-divider">
            <div className="line"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line"></div>
          </div>
        </div>
        <div className="row px-5 mt-4">
          <div className="col-md-6 ps-md-5">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
          <div className="col-md-6 pe-md-5">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
      </div>
    </div>
  );
}