import React from "react";

const ScrollDown = () => {
  return (
    <div className="home__scroll">
      <a href="#about" className="home__scroll-button button--flex">
        <svg
          width="32px"
          height="32px"
          className="home__scroll-mouse"
          viewBox="0 0 247 390"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          style={{
            fillRule: "evenodd",
            clipRule: "evenodd",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeMiterlimit: 1.5,
          }}
        >
          {/* Wheel inside the mouse */}
          <path
            className="wheel"
            d="M123.5 79.8 L123.5 120"
            style={{
              fill: "none",
              stroke: "var(--title-color)",
              strokeWidth: "20px",
            }}
          ></path>

          {/* Mouse outline */}
          <path
            id="mouse"
            d="M236.7,123.4c0,-62.6 -50.8,-113.4 -113.4,-113.4c-62.6,0 -113.4,50.8 -113.4,113.4v143.2c0,62.6 50.8,113.4 113.4,113.4c62.6,0 113.4,-50.8 113.4,-113.4V123.4Z"
            style={{
              fill: "none",
              stroke: "var(--title-color)",
              strokeWidth: "20px",
            }}
          ></path>
        </svg>
        <span className="home__scroll-name">Scroll Down</span>
        <i className="uil uil-arrow-down home__scroll-arrow"></i>
      </a>
    </div>
  );
};

export default ScrollDown;
