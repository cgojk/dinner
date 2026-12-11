
import React from "react";
import InfoText from "../InfoText";
import pattern from "../images/patterns/pattern-divide.svg";
import patternfirst from "../images/patterns/pattern-curve-top-right.svg";
import patternlast from "../images/patterns/pattern-curve-bottom-right.svg"
import patternlines from "../images/patterns/pattern-lines.svg";



export default function Info() {
  return (

    <section className="info">
      {/* First section: white background */}
      <section className="info__section--light container">
        <ul className="info__list ">
          {InfoText.filter((info) => info.id === 1 || info.id === 2).map((info) => (
      <li key={info.id} className="info__item">
               {/* Image and decorative pattern */}
         <div className="image__info--wrapper ">
          <img
            src={info.id === 1 ? patternfirst : patternlast}
            alt=""
            aria-hidden="true"
            className={`pattern ${
              info.id === 1 ? "pattern--first" : "pattern--last"
            }`}
          />
              <picture className="image__info--container">
            <source
              media="(min-width: 1200px)"
              srcSet={info.imageDesktop}
            />

            <source
              media="(min-width: 600px)"
              srcSet={info.imageTablet}
            />

            <img
              src={info.imageMobile}
              alt={info.alt}
              className="image__info"
              // width="327"
              // height="400"
              loading="lazy"
              decoding="async"
            />
          </picture>
         

          {info.id === 2 && (
    <img
      src={patternlines}
      alt=""
      aria-hidden="true"
      className="pattern__lines"
    />
  )}

</div>
 <div className="info__content">
          <img
    src={pattern}
    alt=""
    aria-hidden="true"
    className="pattern__icon"
  />
          <h2 className="info__title">{info.title}</h2>
          <p className="info__text">{info.description}</p>
 </div>

  

 </li>
          ))}
        </ul>
      </section>



      {/* Second section: black background */}
      <section className="info__section--dark ">
        <div className="wrapper__info--text container">
        <div className="wrapper__title--text">
          <img src ={pattern}></img>
        <h1 className="title__dark--light">A few Highlights form our menu</h1>
        <p className="info__text"> We cater for all ittary requirements. but here's a glipse at some of our diner's favorites.  Our menu is revamped every season.</p>
        </div>
        <ul className="info__list">
          {InfoText.filter((info) => [3, 4, 5].includes(info.id)).map((info) => (
            <li key={info.id} className="info__item">
              <picture className="image__info--container">
                <source
                  media="(min-width: 1024px)"
                  srcSet={info.imageDesktop}
                />

                <source
                  media="(min-width: 710px)"
                  srcSet={info.imageTablet}
                />

                <img
                  src={info.imageMobile}
                  alt={info.alt}
                  className="image__info"
                   loading="lazy"
                />
              </picture>

              <div className="info__content">
                <img src={pattern} alt="" className="pattern__info" />

                <h2 className="info__title">{info.title}</h2>

                <p className="info__text">{info.description}</p>
              </div>
            </li>
          ))}
        </ul>
        </div>
      </section>
   
    </section>
  );
}