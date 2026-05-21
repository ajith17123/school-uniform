import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {
    return (

<>

<footer className='footer-sec py-5'>
  <div className='container'>
    <div className='row g-4'>
      
      <div className='col-lg-4 col-md-6'>
        <div className='footer-brand-box'>
          <h3 className='footer-logo'>Fit Wear</h3>
          <p className='footer-desc'>
            Premium school uniform manufacturers crafted with premium-grade long-lasting textiles. Bringing smart discipline, ultimate durability, and crisp comfort to standard classroom dress codes.
          </p>
          <div className='footer-social-icons justify-content-center'>
            <a href="https://instagram.com"><i className="bi bi-instagram"></i></a>
            <a href="https://facebook.com"><i className="bi bi-facebook"></i></a>
            <a href="https://wa.me/919958624587"><i className="bi bi-whatsapp"></i></a>
          </div>
        </div>
      </div>

      <div className='col-lg-2 col-md-6 col-6'>
        <div className='footer-links-box'>
          <h5 className='footer-heading'>Shop Catalog</h5>
          <ul className='footer-links-list'>
            <li><Link to="/product">Boy's Uniform</Link></li>
            <li><Link to="/product">Girl's Uniform</Link></li>
            <li><Link to="/product">Shoes</Link></li>
            <li><Link to="/product">Order Uniform</Link></li>
          </ul>
        </div>
      </div>

      <div className='col-lg-2 col-md-6 col-6'>
        <div className='footer-links-box'>
          <h5 className='footer-heading'>Company</h5>
          <ul className='footer-links-list'>
            <li><Link to="/about">Who We Are</Link></li>
            <li><NavHashLink to="/about#cont">Support</NavHashLink></li>
            <li><Link to="/">Terms of Service</Link></li>
            <li><Link to="/">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className='col-lg-4 col-md-6'>
        <div className='footer-links-box'>
          <h5 className='footer-heading'>Contact Us</h5>
          <p className='footer-contact-item'>
            <i className="bi bi-geo-alt-fill"></i> Fit Wear, Chennai.
          </p>
          <p className='footer-contact-item'>
            <i className="bi bi-telephone-fill"></i> +91 98568 55247
          </p>
          <p className='footer-contact-item'>
            <i className="bi bi-envelope-fill"></i> support@fitwear.com
          </p>
        </div>
      </div>

    </div>

    <hr className='footer-divider' />

    <div className='row'>
      <div className='col-12 text-center'>
        <p className='footer-copy-text'>
          &copy; {new Date().getFullYear()} Fit Wear Uniforms. All Rights Reserved.
        </p>
      </div>
    </div>

  </div>
</footer>

</>

    )
}
export default Footer;