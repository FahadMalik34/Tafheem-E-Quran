import { siteName } from '../data/siteData';

const Footer = ({ whatsappLink }) => (
  <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand">
        <div className="logo">
          <img src={`${process.env.PUBLIC_URL}/images/titallogo.jpeg`} alt={siteName} />
        </div>
        <p className="subtle">Trusted online platform for learning the Holy Quran with understanding and devotion.</p>
        <div className="footer-social">
          <a href={whatsappLink} aria-label="WhatsApp" target="_blank" rel="noreferrer">
            WA
          </a>
          <a href="mailto:tafheemequran306@gmail.com" aria-label="Email">
            @
          </a>
          <a href="#contact" aria-label="Contact">
            ✆
          </a>
        </div>
      </div>

      <div className="footer-columns">
        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <span>Online Quran Service (USA/UK/UAE)</span>
          <span>One-on-One Classes</span>
          <span>Certified Teachers</span>
        </div>
        <div className="footer-col">
          <h4>Get in Touch</h4>
          <span>+92 316 453 4306</span>
          <span>tafheemequran306@gmail.com</span>
        </div>
      </div>
    </div>
    <div className="footer-bottom">
      <span>Copyright © 2025 {siteName}. All rights reserved.</span>
      <span>Bahawalpur, Punjab, Pakistan</span>
    </div>
  </footer>
);

export default Footer;
