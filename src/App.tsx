import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import OurService from "./components/OurService";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

import "./index.css";

const App = () => {
    return (
        <div className="w-full overflow-x-clip">
            <Header />
            <main>
                <section id="home" className="hero-section"><Hero /></section>
                <section id="about" className="section section-plain"><AboutUs /></section>
                <section id="services" className="section section-tint"><OurService /></section>
                <section id="products" className="section section-plain"><Products /></section>
                <section className="section section-tint"><Testimonials /></section>
                <section id="contact" className="section section-plain"><ContactUs /></section>
            </main>
            <Footer />
        </div>
    );
};

export default App;

