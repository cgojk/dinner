import React from "react";
import third from "../datathirdsection.js";
import { useState } from "react";

import Button from "./Button";
import shape from "../images/patterns/pattern-curve-top-right.svg";
import patternlines from "../images/patterns/pattern-lines.svg";


export default function ThirdSection() {

   const [activeEvent, setActiveEvent] = useState("family");

    const selectedEvent = third.find(
    (event) => event.id === activeEvent
  );
  return (
    <>
      {/* First section: white background */}
      <section className="info__section--light_third">
       
        <div className="wrapper__third--container container">
         <div className="image__info--wrapper">
           <div className="shape"><img src={shape}/></div>
           
              <picture className="image__info">
                <source
                  media="(min-width: 1024px)"
                  srcSet={selectedEvent.desktop}
                />

                <source
                  media="(min-width: 710px)"
                  srcSet={selectedEvent.tablet}
                />

                <img
                  src={selectedEvent.mobile}
                  alt="Family Gathering"
                  className="image__info--light"
                />
              </picture>
               <img
                    src={patternlines}
                    alt=""
                    aria-hidden="true"
                    className="pattern__lines"
                  />
               </div>
           
              <ul className="menu__list">
                {third.map((event)=>(
                              <li
              key={event.id}
              className={`menu__item ${
                activeEvent === event.id ? "active" : ""
              }`}
              onClick={() => setActiveEvent(event.id)}
            >
              {event.title}
            </li>
                ))}
                
              </ul>

              <div className="info__content--light">
             
                <h2 className="info__title">{selectedEvent.title}</h2>

                <p className="info__text"> {selectedEvent.description}</p>
              </div>
         
   
      
        <Button
                 to="/booking"
                
                 variant="dark"
                  className="button__container"
               >
                 Book a Table
        </Button>
        </div>
    </section>

     
     </>
  );
}