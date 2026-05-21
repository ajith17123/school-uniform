import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav () {
    return (

<>

<section className='nav-sec'>
  <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Fit Wear</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Boy's Uniform</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Girl's Uniform</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">Who We Are</Link>
        </li>
         <li className="nav-item">
          <NavHashLink className="nav-link" to="/about#cont">Support</NavHashLink>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="/login">Login</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="/">Cart</Link>
        </li>
      </ul>
      <div className='nav-btns'>
      <button className='order-nav'><NavHashLink className='or-nav' to="/product#order">Order Uniform</NavHashLink></button>
      <button className='track-nav'><NavHashLink className='tr-nav' to="/about#track">Track Order</NavHashLink></button>
      </div>
    </div>
  </div>
</nav>
</section>

</>

    )
}
export default Nav;