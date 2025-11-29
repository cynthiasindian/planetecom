import { useEffect, useRef } from 'react';
import { ReactTyped } from 'react-typed';
import './HeroSection.css';

const HeroSection = () => {
  const typedRef = useRef(null);

  return (
    <section id="home" className="home-bg h-100vh">
      <div className="bg-overlay"></div>
      <div className="home-container">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="home-content text-center text-white">
                <h1 className="header_title">
Unlock Your E-Commerce Potential
                  <br />
                  
                  <ReactTyped
                    strings={[
                      '$10K-$50K/Month',
                      'Great Products, Growing Profits'
            ]}
                    typeSpeed={60}
                    backSpeed={40}
                    backDelay={2000}
                    loop
                    showCursor={true}
                    cursorChar="|"
                  />
                </h1>
               
                <div className="mt-5">
                  <a href="#contact" className="btn btn-outline-custom btn-rounded">
                    Start Your Journey
                  </a>
                </div>
                <ul className="social_home list-inline mt-5">
                  <li className="list-inline-item">
                    <a href="#" className="text-white">
                      <i className="mdi mdi-facebook"></i>
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a href="#" className="text-white">
                      <i className="mdi mdi-twitter"></i>
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a href="#" className="text-white">
                      <i className="mdi mdi-instagram"></i>
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a href="#" className="text-white">
                      <i className="mdi mdi-linkedin"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll_down">
        <a href="#about" className="scroll-link">
          <i className="mdi mdi-arrow-down"></i>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;