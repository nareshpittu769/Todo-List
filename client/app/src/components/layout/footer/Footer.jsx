import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <div className="footer py-8 pb-20 md:pb-0">
      <div className="mycontainer">
        <div className="wrapper text-amber-50 mt-4 p-4 text-center w-full">
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
          <p>If any queries ? <br /> contact: nareshpittu769@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
