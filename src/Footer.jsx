import React from "react";
const Footer = () => {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  return (
    <footer className="footer">
        {(hour >= openHour &&
          hour < closeHour &&
          `We’re open until ${closeHour}:00`) ??
          `We’re closed. Our hours are ${openHour}:00 to ${closeHour}:00`}
    </footer>
  );
};

export default Footer;
