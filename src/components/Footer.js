import { ArrowUp } from "lucide-react";
import React from "react";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    const heroSection = document.getElementById("home");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Anish Verma. All rights reserved.</p>
          <p>Built with ❤️ using React</p>
        </div>

        {/* Centered Scroll to Top Button */}
        <div className="scroll-top-wrapper">
          <button onClick={scrollToTop}>
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
