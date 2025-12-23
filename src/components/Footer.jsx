import React from 'react';
export default function Footer() {
  return (
    <footer className="footer pt-5">
      <div className="container py-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <h3 className="text-uppercase mb-3">Location</h3>
            <p>2215 John Daniel Drive</p>
            <p className="mb-0">Clark, MO 65243</p>
          </div>
          <div className="col-md-4">
            <h3 className="text-uppercase mb-3">Around the Web</h3>
            <div className="icons d-flex justify-content-center gap-2">
              <a href="#" className="social-icon">
                <i className="fa-brands fa-facebook mx-1"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-twitter mx-1"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-linkedin-in mx-1"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fa-brands fa-globe mx-1"></i>
              </a>
            </div>
          </div>
          <div className="col-md-4">
            <h3 className="text-uppercase mb-3">About Freelancer</h3>
            <p className="mb-0">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom py-3 text-center">
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </footer>
  );
}