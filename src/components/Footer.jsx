
import React from "react";
import readydesktop from "../images/homepage/ready-bg-desktop.jpg";
import readytablet from "../images/homepage/ready-bg-tablet.jpg";
import readymobile from "../images/homepage/ready-bg-mobile.jpg";
import Button from "./Button";
import logo from "../images/logo.svg";



export default function Footer() {
  return (
    <>
      {/* First section: white background */}
      <section className="info__section--footer">
      <div className="wrapper__image__text">
              <picture className="image__info">
                <source
                  media="(min-width: 1024px)"
                  srcSet={readydesktop}
                />

                <source
                  media="(min-width: 710px)"
                  srcSet={readytablet}
                />

                <img
                  src={readymobile}
                  alt="A plate with food on it"
                  className="image__info"
                />
              </picture>
                 

              <div className="info__content">
              
                 <div className="title">
                   <h2 className="info__title">Ready to make a </h2>
                   <h2 className="info__title">reservation?</h2>
                  </div>
 <Button
                         to="/booking"
                        
                         variant="light"
                          className="button__container"
                       >
                         Book a Table
                </Button>
     </div>
           
              </div>
        
     <div className="footer__text">
        <div className="logo__section">
          <img src={logo} alt="logo" className="footer__logo"/>
        </div>
      
        <div className="address__section">
          <p>Morthwaite, Sedbergh</p>
          <p>Cumbria</p>
          <p>+00 44 123 4567</p>
        </div>
        <div className="open__section">
        
          <p>OPEN TIMES</p>
          <p>Mon - Fri: 09:00 AM - 10:00 PM</p>
          <p>Sat - Sun: 09:00 AM - 11:00 PM</p>
      </div>
     </div>
    
      </section>
        
  
</>
  );
      
}