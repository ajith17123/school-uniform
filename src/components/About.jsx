import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import v1 from '../assets/videos/v1.mp4';
import v2 from '../assets/videos/v2.mp4';
import v3 from '../assets/videos/v3.mp4';
import v4 from '../assets/videos/v4.mp4';

function About () {

const videosList = [
        { id: 1, src: v1},
        { id: 2, src: v2},
        { id: 3, src: v3},
        { id: 4, src: v4}
    ];

    return (

<>

{/* {aboutsection} */}

<section className='about-sec py-5'>
  <div className='container'>
     <h2 className='section-title' data-aos="fade-up">Who We Are</h2>
     <div className='row justify-content-center'>
        <div className='col-12' data-aos="fade-up" data-aos-delay="200">
           <div className='about-text'>
             <p className='about-para'>
                       At <strong>Fit Wear</strong>, we are dedicated to manufacturing premium-grade school uniforms engineered for standard classroom discipline and daily high-durability performance. We merge elite long-lasting textiles with supreme industrial stitching precision, ensuring every garment provides breathable comfort and custom fitting throughout the rigorous academic year. Trusted by premier institutional boards, parents, and young scholars alike, we bridge the gap between crisp presentation and unmatched resilience to help students step out onto campus grounds with ultimate confidence.
             </p>
           </div>
        </div>
     </div>
  </div>
</section>

{/* {gallerysection} */}

<section className='gallery-sec py-5'>
          <div className='container'>
             <h2 className='section-title text-center mb-5' data-aos="fade-up">Our Showcase Insights</h2>
             <div className='row g-4'>
                {videosList.map((vid) => (
                    <div className='col-lg-3 col-md-6 col-12' key={vid.id} data-aos="zoom-in" data-aos-delay={vid.id * 100}>
                        <div className='video-card'>
                            <div className='video-wrapper'>
                                <video 
                                    className='gallery-video img-fluid' 
                                    controls 
                                    muted 
                                    autoPlay
                                    preload="metadata"
                                >
                                    <source src={vid.src} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        </div>
                    </div>
                ))}
             </div>
          </div>
        </section>

{/* {tracksection} */}

<section className='track-sec py-5' id='track' >
    <div className='container'>
      <h2 className='section-title text-center mb-4' data-aos="fade-up">Track Your Uniform Order</h2>
      <div className='row justify-content-center'>
         
     <div className='col-lg-6 col-md-8 col-12' data-aos="fade-up">
        <div className='track-card'>
            <form className='form-track'>
            <div className='mb-3'>
               <h5 className='track-title'>Track By Order No.</h5>
               <input type="text" className='form-control' placeholder='Enter Order Id' />
            </div>
            <div className='mb-3'>
               <h5 className='track-title'>Track By Mobile No.</h5>
               <input type="text" className='form-control' placeholder='Enter Mobile Number' />
            </div>
            </form>
        </div>
         <button className='btn-track'>Track Order</button>
     </div>

      </div>
    </div>
</section>

{/* {contactsection} */}

<section className="contact-sec py-5" id='cont'>
            <div className="container">
                
         <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>

                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8 col-12" data-aos="zoom-in" data-aos-delay="100">
                        <div className="contact-card">
                            
                            <form className="contact-form">
                                
                                <div className="mb-4">
                                    <label className="form-label contact-label">Your Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control contact-input" 
                                        placeholder="Enter your Name" 
                                        required 
                                    />
                                </div>

                        <div className="mb-4">
                                    <label className="form-label contact-label">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control contact-input" 
                                        placeholder="Enter your email address" 
                                        required 
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label contact-label">Message</label>
                                    <textarea 
                                        className="form-control contact-input" 
                                        rows="4" 
                                        placeholder="How Can We Help You?" 
                                        required
                                    ></textarea>
                                </div>

                                <div className="text-center mt-4">
                                    <button type="submit" className="contact-btn">
                                        Send Message
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>
                </div>

            </div>
        </section>

{/* {mapsection} */}

<section className='map-sec py-5' data-aos="fade-up">
    <div className='container'>
        <div className='row justify-content-center'>
            <div className='col-12'>
                <div className='map-wrapper'>
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5711611762194!2d80.2541243!3d13.0624021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526615b15b5555%3A0x7d6f7c9e01a91d!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716123456789!5m2!1sen!2sin" 
                        width="100%" 
                        height="400" 
                        allowFullScreen="" 
                        loading="lazy" 
                        title="Map Location"
                        className="google-map"
                    ></iframe>
                </div>
            </div>
        </div>
    </div>
</section>


</>

    )
}
export default About;