import React, { useState, useEffect } from "react";
import "./Header.css"; // Import the CSS file for styling
import oraneImage from "../Image/logo.png";

function Header() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date().getTime();
      const deadline = now + 6 * 24 * 60 * 60 * 1000; // 6 days ahead

      const distance = deadline - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    };

    calculateCountdown(); // Run initially
    const intervalId = setInterval(calculateCountdown, 1000); // Update every second

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, []);

  return (
    <header>
      <div className="container">
        <div className="logo">
          <img src={oraneImage} alt="Daksha Logo" />
          {/* <p>Daksha Software Solutions Pvt. Ltd.</p> */}
        </div>
        <div className="countdown">
          <div className="countdown-item">
            <span>{countdown.days}</span>
            <p>DAYS</p>
          </div>
          <div className="countdown-item">
            <span>{countdown.hours}</span>
            <p>HOURS</p>
          </div>
          <div className="countdown-item">
            <span>{countdown.minutes}</span>
            <p>MINUTES</p>
          </div>
          {/* <div className="countdown-item">
            <span>{countdown.seconds}</span>
            <p>SECONDS</p>
          </div> */}
        </div>{" "}
         
        <nav>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/program">Program</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </nav>
        <button className="cta-button">Register for Webinar →</button>
      </div>
    </header>
  );
}

export default Header;
