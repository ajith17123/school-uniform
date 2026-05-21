import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';
import p6 from '../assets/images/p6.jpg';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';
import p9 from '../assets/images/p9.jpg';
import p10 from '../assets/images/p10.jpg';
import p11 from '../assets/images/p11.jpg';
import p12 from '../assets/images/p12.jpg';

function Product () {

const proddata = [

     {id: 1, name: "Primary School Uniform Style - 1", price: "380.00", img: p1},
     {id: 2, name: "Primary School Uniform Style - 2", price: "380.00", img: p2},
     {id: 3, name: "Primary School Uniform Style - 3", price: "380.00", img: p3},
     {id: 4, name: "Primary School Uniform Style - 4", price: "380.00", img: p4},
     {id: 5, name: "Primary School Uniform Style - 5", price: "380.00", img: p5},
     {id: 6, name: "Primary School Uniform Style - 6", price: "380.00", img: p6},
     {id: 7, name: "Primary School Uniform Style - 7", price: "380.00", img: p7},
     {id: 8, name: "Primary School Uniform Style - 8", price: "380.00", img: p8},
     {id: 9, name: "Primary School Uniform Style - 9", price: "380.00", img: p9},
     {id: 10, name: "Primary School Uniform Style - 10", price: "380.00", img: p10},
     {id: 11, name: "Primary School Uniform Style - 11", price: "380.00", img: p11},
     {id: 12, name: "Primary School Uniform Style - 12", price: "380.00", img: p12},
      
]

    return (

<>

<section className='prod-sec py-5'>
   <div className='container'>
    <h2 className='sec-title'>Our Uniforms</h2>
      <div className='row g-4'>
         
      {proddata.map((item) => (
        <div className='col-12 col-md-3' key={item.id} data-aos="fade-up" data-aos-delay={item.id * 50}>
            <div className='product-card card h-100'>
               
             <div className='img-card'>
              <img src={item.img} alt={item.name} className='img-fluid prod-img' />
             </div>

             <div className='card-body'>
                <h5 className='card-title'>{item.name}</h5>
             </div>

             <div className='price-box'>
                <p className='price-para'>Starting From 
                    <span className='price-span'>
                        <i className="bi bi-currency-rupee"></i>
                        {item.price}
                    </span>
                </p>
             </div>

             <button className='prod-btn'>Add To Cart</button>

            </div>
        </div>
      ))}

      </div>
   </div>
</section>

<section className='order-sec py-5' id='order'>
   <div className='container'>
     <h2 className='sec-title' data-aos="fade-up">Order Uniform</h2>
      <div className='row justify-content-center'>
          
    <div className='col-lg-8 col-md-10 col-12' data-aos="zoom-in" data-aos-delay="150">
       <div className='order-booking-card'>

        <form>
        <div className='row g-4'>

    <div className='col-md-6 col-12'>
        <label className='form-label order-label'>Select School / Institution</label>
        <select className='form-select order-select' required>
        <option value="">-- Choose Institution --</option>
        <option value="1">St. Patrick Elite Matric Higher Secondary School</option>
        <option value="2">Vikas International Public Campus</option>
        <option value="3">National Model Global Academy</option>
        </select>
    </div>

    <div className='col-md-6 col-12'>
        <label className='form-label order-label'>Standard / Grade Class</label>
        <select className='form-select order-select' required>
        <option value="">-- Choose Class Group --</option>
        <option value="lkg">Kindergarten (LKG - UKG)</option>
        <option value="primary">Primary (Class 1st - 5th)</option>
        <option value="middle">Middle School (Class 6th - 8th)</option>
        <option value="higher">High School (Class 9th - 12th)</option>
    </select>
    </div>

    <div className='col-md-6 col-12'>
        <label className='form-label order-label'>Uniform Type Gender Segment</label>
        <div className='d-flex gap-3 mt-1'>
        <div className='form-check flex-fill category-radio-box'>
            <input className='form-check-input' type='radio' name='genderType' id='boySegment' required />
            <label className='form-check-label ms-2 fw-bold' htmlFor='boySegment'>Boy's Uniform</label>
        </div>
        <div className='form-check flex-fill category-radio-box'>
            <input className='form-check-input' type='radio' name='genderType' id='girlSegment' required />
            <label className='form-check-label ms-2 fw-bold' htmlFor='girlSegment'>Girl's Uniform</label>
        </div>
        </div>
    </div>

    <div className='col-md-6 col-12'>
        <label className='form-label order-label'>Approximate Age / Fit Size Reference</label>
        <select className='form-select order-select' required>
            <option value="">-- Select Size Window --</option>
            <option value="22">Size 22 (Age 4-5 Yrs)</option>
            <option value="26">Size 26 (Age 6-7 Yrs)</option>
            <option value="32">Size 32 (Age 8-10 Yrs)</option>
            <option value="36">Size 36 (Standard Fit)</option>
            <option value="custom">Request Custom Tailor Measurements</option>
        </select>
    </div>

    <div className='col-12 text-center mt-4'>
        <button type='submit' className='btn-order-submit'>
         Confirm Uniform Details
        </button>
    </div>

       </div>
       </form>
       </div>
    </div>

      </div>
   </div>
</section>

</>

    )
}
export default Product;