

import { useState, useRef, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import menuData from "./menu.json"
import aboutIMG from "./assets/aboutIMG.jpg";
import Faopen from "/bars.svg";
import FAclose from "/xmark.svg";
import "./App.css";





function TestimonialCarousel(){
  const testimonials = [
    {id :1 , text : "Best coffee I’ve ever had!", author: "sarah", image : ""},
    {id :2 , text : "A morning without this coffee feels incomplete", author: "James" , image : "" },
    {id :2 , text : "Rich, bold, and smooth — just perfect.", author: "Adam" , image : ""}
  ]


  const [current, setcurrent] = useState(0)


  const goLeft = () => {
    setcurrent((prev) => (prev-1 + testimonials.length) %testimonials.length);
  };

  const goRight = () => {
    setcurrent((prev) => (prev +1) %testimonials.length);
  };
  return (
    <>
<div className="testimonial-carousel">
      <div className="slide">
        <p>"{testimonials[current].text}"</p>
        <h4>- {testimonials[current].author}</h4>
      </div>
            <button onClick={goLeft}><FaArrowLeft /></button>

      <button onClick={goRight}><FaArrowRight /></button>
    </div>    </>
  )
}


function App() {
  const [menu, setMenu] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // navbar
  const navRef = useRef(null);
  const showNav = () => {
    navRef.current.classList.toggle("responsive");
  };

  // ✅ this must run before return checks
  useEffect(() => {
    setTimeout(() => {
      setMenu(menuData)
      setLoading(false)
    
    }, 1000)
  }, []);

  // global loading/error states
  if (loading) return <div className="spinner"></div>;
  if (errorMessage) return <p>Error: {errorMessage}</p>;

  return (
    <>
            <nav className="normal-nav">
          <label className="logo"><span>King's</span> Coffee</label>
          <ul ref={navRef}>
            <li><a href="#">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <img onClick={showNav} className="nav-btn" src={Faopen} alt="menu" />
        </nav>

      <section id="home">

        <div className="home">
          <h1>Craft Coffee, Redefined</h1>
          <p>
            From farm to cup, we bring you ethically sourced beans and brews
            that tell a story.
          </p>
          <button>See Menu</button>
        </div>
      </section>

<section id="menu">
  <h3>Our Top Menu</h3>
  <div className="menu">
    {menu.map((item) => (
      <div key={item.id} className="menu-item">
        <img src={item.img_url} alt={item.name} />
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <p><strong>{item.price}</strong></p>
        <p>⭐ {item.rating}</p>
      </div>
    ))}
  </div>
</section>

      <section id="about">
        <div className="about-grid">
          <div className="about-img">
            <img src={aboutIMG} alt="" />
          </div>

        
        <div className="about-text">
          <h3>☕ About Us</h3>
          <p>
At King's Coffee, coffee isn’t just a drink—it’s a ritual, a journey, and a story in every cup. Our beans begin their life in lush highlands, nurtured by farmers who have passed down their craft for generations. Every harvest is handpicked at peak ripeness, ensuring that only the best beans make their way to our roastery.

We roast in small, carefully monitored batches to preserve the natural flavors and aromas of each origin. 
<br />
<br />

But coffee is more than taste. It’s about connection—the conversations sparked over a steaming cup, the quiet mornings of reflection, and the energy that fuels creativity. That’s why we focus on sustainability, fair trade, and ethical sourcing, so you can enjoy your brew knowing it supports communities at every stage of the journey.

Whether you’re discovering us for the first time or you’re already part of our coffee family, we invite you to experience what makes our blends special: authentic flavor, honest sourcing, and passion in every pour.</p>
        </div>
        </div>
      </section>

      <section id="testimonial">
        <div>
          <h3>Every Cup, a Story Worth Sharing</h3>
          <p>Our customers don’t just drink coffee — they experience it. Here’s what they have to say about their favorite brews</p>
        </div>


            <TestimonialCarousel />





      </section>
<hr />
      <section id="contact">
        <div>
        <h3>Want to Contact Us?</h3>
        <p>Simply fill the form,we would be sure to respond</p>
         </div>


         <div className="contact-grid">
<div className="contact-info">
      <h3>Visit Us</h3>
      <p>📍 123 Coffee Street, Lagos</p>
      <p>☎️ +234 800 123 4567</p>
      <p>✉️ hello@kingscoffee.com</p>
      <p>⏰ Mon - Sat: 7am - 9pm</p>
    </div>

        <div className="contact-form">
        
            <input placeholder = "Name" type="text" />
            <input placeholder="Email" type="email" />
            <textarea placeholder="Message" cols={30} rows={15} name="" id=""></textarea>
            <input className="submit" type="submit" />




        </div>


         </div>

      </section>
      <section id="newsletter">
        <div className="newsletter-text">
          <h3>Stay Connected, Stay Caffeinated</h3>
          <p>Be the first to know about new blends, exclusive offers, and coffee tips you won’t find anywhere else.</p>
        </div>

      <div>
        <input placeholder="Message" type="text" />
        <input className="submit" type="submit" />
      </div>

      </section>
      <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>King's Coffee</h2>
          <p>
            Brewing moments that matter. From farm to cup, we deliver ethically
            sourced beans with passion in every pour.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonial">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>123 Coffee Street, Aroma City</p>
          <p>Email: hello@kingscoffee.com</p>
          <p>Phone: +234 801 234 5678</p>
        </div>

        <div className="footer-newsletter">
          <h3>Stay Connected</h3>
          <p>
            Sign up to receive our latest brews, offers, and stories straight to
            your inbox.
          </p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
          {/* <img src={newsletterIMG} alt="Newsletter signup" /> */}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© King's Coffee. All Rights Reserved.</p>
      </div>
    </footer>
    </>
  );
}

export default App;
