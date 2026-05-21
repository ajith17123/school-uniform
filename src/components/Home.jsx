import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import h1 from '../assets/images/h1.jpg';
import h2 from '../assets/images/h2.jpg';
import h3 from '../assets/images/h3.jpg';
import pp1 from '../assets/images/pp1.jpg';
import pp2 from '../assets/images/pp2.jpg';
import pp3 from '../assets/images/pp3.jpg';
import pp4 from '../assets/images/pp4.jpg';
import img1 from '../assets/images/im1.jpg';
import img2 from '../assets/images/im2.jpg';
import img3 from '../assets/images/im3.jpg';
import img4 from '../assets/images/im4.jpg';

function Home () {

const prodd = [
    {id:1, img: pp1, name: "Primary School Uniform", price: "500"},
    {id:2, img: pp2, name: "Primary School Uniform", price: "500"},
    {id:3, img: pp3, name: "Primary School Uniform", price: "500"},
    {id:4, img: pp4, name: "Primary School Uniform", price: "500"}
]

    return (

<>

{/* {herosection} */}

<section className='hero-sec'>
   <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={h1} className="d-block w-100" alt="schooldress" />
    </div>
    <div className="carousel-item">
      <img src={h2} className="d-block w-100" alt="schooldress" />
    </div>
    <div className="carousel-item">
      <img src={h3} className="d-block w-100" alt="schooldress" />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</section>

{/* {productsection} */}

<section className='prod-sec py-5'>
   <div className='container'>
       <h2 className='sec-title' data-aos="fade-up">Our Featured Products</h2>
       <div className='row g-4'>
          
{prodd.map((item)=> (
    <div className='col-12 col-md-3' key={item.id} data-aos="fade-up" data-aos-delay={item.id * 100}>

        <div className='prod-card card h-100'>
             
         <div className='prod-img'>
           <img src={item.img} alt={item.name} className='img-fluid img-card' />
         </div>

         <div className='card-body'>
           <h5 className='card-title'>{item.name}</h5>
           <div className='card-price'>
              <p className='price-tag'>Starting From <span><i className="bi bi-currency-rupee"></i>{item.price}</span></p>
           </div>
         </div>
         
<button className='cart-btn'>View Details</button>
        </div> 

    </div>
))}

       </div>
   </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
   <div className='container'>
    <h2 className='sec-title' data-aos="fade-up">Who We Are</h2> 
      <div className='row'>
         
      <div className='col-12' data-aos="fade-up" data-aos-delay="100">
        <div className='about-text'>
            <p className='about-para'>
                        Welcome to <strong>Fit Wear</strong>, your premium institutional uniform destination. 
                        We believe that a school uniform is more than just standard apparel—it represents pride, discipline, and identity. 
                        Our mission is to engineer high-durability, premium-comfort uniforms crafted from top-tier textiles designed to withstand 
                        the rigorous academic and athletic demands of a student's day-to-day life.
           </p>
        </div>
      </div>
      <button className='abt-btn'><Link className='btn-about' to="/about">Read More</Link></button>

      </div>
   </div>
</section>

{/* {imagesection} */}

<section className='img-sec py-5'>
   <div className='container'>

       <div className='row g-4 mb-5'>

          <div className='col-md-6 col-12' data-aos="zoom-in-right">
             <div className='img-card card '>
                <img src={img1} alt="dress" className='img-fluid img-prod' />
             </div>
          </div>

          <div className='col-md-6 col-12' data-aos="zoom-in-left">
             <div className='img-card card '>
                <img src={img2} alt="dress" className='img-fluid img-prod' />
             </div>
          </div>

       </div>

    <div className='row g-4'>

          <div className='col-md-6 col-12' data-aos="zoom-in-right" data-aos-delay="100">
             <div className='img-card card '>
                <img src={img3} alt="dress" className='img-fluid img-prod' />
             </div>
          </div>

          <div className='col-md-6 col-12' data-aos="zoom-in-left" data-aos-delay="100">
             <div className='img-card card '>
                <img src={img4} alt="dress" className='img-fluid img-prod' />
             </div>
          </div>

       </div>

   </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5 '>
           <div className='container'>
              <div className='row g-4 text-center justify-content-center'>

                 <div className='col-6 col-md-3' data-aos="zoom-in" data-aos-delay="100">
                    <div className='stat-card rounded-4 h-100'>
                        <h3 className='stat-counter display-4 mb-2' >
                            15+
                        </h3>
                        <p className='stat-label mb-0'>
                            Partner Schools & Institutions
                        </p>
                    </div>
                 </div>

                 <div className='col-6 col-md-3' data-aos="zoom-in" data-aos-delay="200">
                    <div className='stat-card rounded-4 h-100'>
                        <h3 className='stat-counter display-4 mb-2' >
                            25K+
                        </h3>
                        <p className='stat-label mb-0'>
                            Happy Students Fitted
                        </p>
                    </div>
                 </div>

                 <div className='col-6 col-md-3' data-aos="zoom-in" data-aos-delay="300">
                    <div className='stat-card rounded-4 h-100'>
                        <h3 className='stat-counter display-4 mb-2' >
                            99%
                        </h3>
                        <p className='stat-label mb-0'>
                            Size Fitting Accuracy Rate
                        </p>
                    </div>
                 </div>

                 <div className='col-6 col-md-3' data-aos="zoom-in" data-aos-delay="400">
                    <div className='stat-card rounded-4 h-100'>
                        <h3 className='stat-counter display-4 mb-2' >
                            5+
                        </h3>
                        <p className='stat-label mb-0'>
                            Years of Premium Craftsmanship
                        </p>
                    </div>
                 </div>

              </div>
           </div>
        </section>



</>

    )
}
export default Home;