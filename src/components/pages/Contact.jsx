import React, { useState } from 'react';
export default function Contact() 
{
  const [inputs, setInputs] = useState({
    userName: '',
     userAge: '',
    userEmail: '' ,
    userPassword: ''
  });

  const handleChange = (e) => {
  setInputs({ ...inputs, [e.target.id]: e.target.value });
  };

  return (
    <div className="contact py-5 mt-5">
      <div className="container">
        <div className="text-center text-secondary-custom">
          <h2 className="text-uppercase fw-bolder fs-1 mb-3">conatct section</h2>
          <div className="star-divider">
            <div className="line bg-secondary-custom"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line bg-secondary-custom"></div>
          </div>
      </div>
        <div className="row justify-content-center mt-5">
          <div className="col-md-8">
            <form onSubmit={(e) => e.preventDefault()} className="p-4">
              <div className="position-relative mb-4 overflow-hidden">
                <label 
                  htmlFor="userName" 
                  className={`text-main fw-bold mb-2 d-block transition-all ${inputs.userName ? 'translate-y-0 opacity-1' : 'translate-y-100 opacity-0'}`}
                  style={{ transition: 'all 0.4s ease' }}
                >
                  userName :
                </label>
                <input 
                  type="text" 
                  className="form-control border-0 border-bottom py-3" 
                  id="userName" 
                  placeholder="userName"
                  value={inputs.userName}
                  onChange={handleChange}
                />
              </div>

              <div className="position-relative mb-4 overflow-hidden">
                <label 
                  htmlFor="userAge" 
                  className={`text-main fw-bold mb-2 d-block transition-all ${inputs.userAge ? 'translate-y-0 opacity-1' : 'translate-y-100 opacity-0'}`}
                  style={{ transition: 'all 0.4s ease' }}
                >
                   userAge :
                </label>
                <input 
                  type="text" 
                  className="form-control border-0 border-bottom py-3" 
                  id="userAge" 
                  placeholder="userAge"
                  value={inputs.userAge}
                  onChange={handleChange}
                />
              </div>

              <div className="position-relative mb-4 overflow-hidden">
                <label 
                  htmlFor="userEmail" 
                  className={`text-main fw-bold mb-2 d-block transition-all 
                     ${inputs.userEmail ? 'translate-y-0 opacity-1' : 'translate-y-100 opacity-0'}`}
                  style={{ transition: 'all 0.4s ease' }}
                >
                  userEmail :
                </label>
                <input 
                  type="email" 
                  className="form-control border-0 border-bottom py-3" 
                  id="userEmail" 
                  placeholder="userEmail"
                  value={inputs.userEmail}
                  onChange={handleChange}
                />
              </div>

              <div className="position-relative mb-4 overflow-hidden">
                <label 
                  htmlFor="userPassword" 
                  className={`text-main fw-bold mb-2 d-block transition-all 
                    ${inputs.userPassword ? 'translate-y-0 opacity-1' : 'translate-y-100 opacity-0'}`}
                  style={{ transition: 'all 0.4s ease' }}
                >
                  userPassword :
                </label>
                <input 
                  type="password" 
                  className="form-control border-0 border-bottom py-3" 
                  id="userPassword" 
                  placeholder="userPassword"
                  value={inputs.userPassword}
                  onChange={handleChange}
                />
              </div>
     <button className="btn bg-main text-white px-3 py-2 mt-3" style={{ backgroundColor: '#1abc9c' }}>
                send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}