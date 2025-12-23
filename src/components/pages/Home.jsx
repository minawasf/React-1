import React from 'react';
export default function Home() {
  return (
    <div className="home bg-main text-white d-flex align-items-center justify-content-center py-5" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <div className="text-center">
        <img src="https://routeegy.github.io/startFramework/assets/images/avataaars.svg" alt="avatar" className="mb-4" style={{ width: '250px' }} />
        <h1 className="text-uppercase fw-bolder fs-1 mb-3">start Framework</h1>
        <div className="star-divider">
          <div className="line"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line"></div>
        </div>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </div>
  );
}