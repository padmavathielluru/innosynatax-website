import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import OurService from "./components/OurService";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

import "./index.css";

const App = () => {
    return (
        <div className="min-w-0 w-full max-w-full overflow-x-clip">
        <div id="home" className="hero-section">
            <Header />
            <Hero />
        </div>
        <div id="about" className="about-section">
            <AboutUs />
        </div>
        <div id="services" className="service-section">
             <OurService />       
        </div>
        <div className="testimonial-section">
            <Testimonials />
        </div>
        <div className="clients-section">
            <Clients />
         </div>
         <div id="contact" className="contactus-section">
            <ContactUs />
         </div>
         <div className="footer-section">
            <Footer />
         </div>
        </div>
    );
};

export default App;

