import './Footer.css'
import { Github, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <Link to="/" className="logo-link">
            <h1 className="logo-text">Mealio .</h1>
          </Link>
          <p>This website is made for learning purpose.</p>

          <div className="footer-social-icons">
            <a href="https://github.com/Saurabh-Maurya-8903" target="_blank" rel="noopener noreferrer">
              <Github size={30} />
            </a>

            <a href="https://www.linkedin.com/in/saurabh-maurya-0a27061b9?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
              <Linkedin size={30} />
            </a>

            <a href="https://www.instagram.com/iam_saurabh_08?igsh=eDA3emo1NW53d3N6" target="_blank" rel="noopener noreferrer">
              <Instagram size={30} />
            </a>
          </div>
        </div>

        <div className="footer-content-center">
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>saurabhmaurya0345@gmail.com</li>
          </ul>
        </div>

      </div>
      <hr />
      <p className='footer-copyright'>Copyright 2026 @ Mealio.com - All Right Reserved</p>
    </div>
  )
}

export default Footer